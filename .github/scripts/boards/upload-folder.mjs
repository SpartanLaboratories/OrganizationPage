// Uploads one folder under /boards/ on the live site, a repository's copy (COPY) or, without COPY, the
// index, and confirms it by what the site then serves. Reads build/boards/plan.json, the prepared
// folder and, for the index, build/boards/copies.json; leaves build/boards/results/copy-<name>.json for a copy.
//
// Two rules keep it inside that folder. Every command names its target by an absolute path that is
// checked to lie in it. No command that changes the server's current folder is ever sent. A step the
// server refuses can leave work undone, but it cannot send or delete a file anywhere else.
//
// Also read: SITE_URL, FTP_SERVER, FTP_USERNAME, FTP_PASSWORD, FTP_PROTOCOL, FTP_PORT, FTP_TIMEOUT, and WAITS, the
// seconds before the second and the third attempt, which only tests set. Exit code 0: as planned; 1: a trouble;
// 2: a trouble, and the server gave no login in any attempt.
//
// One attempt to send a folder. When it fails, the next one takes the same steps and sends only what is still to send:
//
//   sequenceDiagram
//     participant U as Uploader
//     participant F as FTP server
//     participant S as Site
//     U->>F: log in, make the folder
//     U->>F: the record, marked as not complete
//     U->>S: is that record served?
//     U->>F: delete the files that left, then their folders
//     U->>F: make the new folders
//     U->>F: send each file that differs
//     U->>S: does what left answer 404?
//     U->>S: is every file served whole?
//     U->>F: the record, complete if both hold
//     U->>S: is that record served?

import { createHash } from 'node:crypto';
import { once } from 'node:events';
import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { relative, sep } from 'node:path';
import { Readable } from 'node:stream';
import { setTimeout as pause } from 'node:timers/promises';
import { Client } from './basic-ftp-6.2.8/dist/index.js';

const work = 'build/boards';
const { env } = process;
const copy = env.COPY ?? '';
const reserved = ['.', '..', '_site', 'index.html', 'record.json', 'record.json.new'];
const isCopyName = /^[A-Za-z0-9._-]+$/.test(copy) && !reserved.includes(copy);

// Text from outside: one line, and never a command to the runner. The escapes are those of annotate in common.sh.
// What shown gives is cut at 300 characters, so that a long text does not fill the log.
const shown = (text) => JSON.stringify(String(text)).slice(0, 300).replaceAll('##[', '# #[');
const say = (line) => console.log(line);
const complain = (line) => console.log(`::error::${line.replaceAll('##[', '# #[').replaceAll('%', '%25')
  .replaceAll('\r', '%0D').replaceAll('\n', '%0A')}`);
const sha256 = (bytes) => createHash('sha256').update(bytes).digest('hex');

// Where the files of the index, and those of a copy, may stand.
const ownPlaces = copy === '' ? /^(index\.html|_site\/.+)$/ : /^(index\.html|docs\/.+)$/;
/** Whether it is a path of this folder: printable ASCII, no empty, "." or ".." part, in one of its own places. */
const isOwn = (path) => typeof path === 'string' && /^[\x20-\x7e]+$/.test(path) && ownPlaces.test(path)
  && path.split('/').every((part) => part !== '' && part !== '.' && part !== '..');

/** Every folder the files stand in, each before the folders inside it. */
const foldersOf = (paths) => [...new Set(paths.flatMap((path) => {
  const parts = path.split('/').slice(0, -1);
  return parts.map((_, at) => parts.slice(0, at + 1).join('/'));
}))].sort();

/** A failure that trying again cannot help. */
class Stop extends Error {}

/**
 * The login, held to the rules of the deploy action the site is uploaded with. A setting that is missing or breaks one
 * of them throws a Stop.
 */
function login() {
  const { FTP_SERVER: host, FTP_USERNAME: user, FTP_PASSWORD: password } = env;
  if (!host || !user || !password) {
    throw new Stop('SPACESHIP_FTP_SERVER, SPACESHIP_FTP_USERNAME and SPACESHIP_FTP_PASSWORD secrets must all be set.');
  }
  const protocol = env.FTP_PROTOCOL || 'ftps';
  if (!['ftp', 'ftps', 'ftps-legacy'].includes(protocol)) {
    throw new Stop('SPACESHIP_FTP_PROTOCOL must be one of: ftp, ftps, ftps-legacy.');
  }
  const implicit = protocol === 'ftps-legacy';
  const number = (text, least, most) => (/^\d+$/.test(text) && Number(text) >= least && Number(text) <= most ? Number(text) : null);
  const port = number(env.FTP_PORT || (implicit ? '990' : '21'), 1, 65535);
  if (port === null || port === 22 || (port === 443 && !implicit)) {
    throw new Stop('SPACESHIP_FTP_PORT must be a port of an FTP server (not 22, and 443 only with ftps-legacy).');
  }
  // The most is the longest delay a timer of Node can hold.
  const timeout = number(env.FTP_TIMEOUT || '90000', 1000, 2 ** 31 - 1);
  if (timeout === null) throw new Stop('SPACESHIP_FTP_TIMEOUT must be an integer in milliseconds (>= 1000).');
  // Always over TLS. The certificate is not checked, as in this repository's other uploads.
  const secureOptions = { rejectUnauthorized: false };
  return { timeout, access: { host, port, user, password, secure: implicit ? 'implicit' : true, secureOptions } };
}

/** What is sent under one login. Besides it only withLogin speaks to the FTP server, to log in and to hang up. */
class Remote {
  constructor(client, boards, folder) {
    Object.assign(this, { client, boards, folder });
  }

  at(path) {
    if (!isOwn(path)) throw new Stop(`Not a path of ${this.folder}: ${shown(path)}`);
    return this.folder + path;
  }

  // A refusal to make or delete something is no failure by itself: it may be there, or gone, already.
  // The next file, or the look at the site, shows whether it mattered.
  async makeSelf() {
    await this.client.sendIgnoringError(`MKD ${this.boards.slice(0, -1)}`);
    if (this.folder !== this.boards) await this.client.sendIgnoringError(`MKD ${this.folder.slice(0, -1)}`);
  }

  // A folder is checked as the path of a page in it, because isOwn knows files alone. The cut takes "/index.html" off
  // again.
  make(path) { return this.client.sendIgnoringError(`MKD ${this.at(`${path}/index.html`).slice(0, -11)}`); }

  dropFile(path) { return this.client.sendIgnoringError(`DELE ${this.at(path)}`); }

  dropFolder(path) { return this.client.sendIgnoringError(`RMD ${this.at(`${path}/index.html`).slice(0, -11)}`); }

  async send(local, path, size) {
    try {
      await this.client.uploadFrom(size === 0 ? Readable.from(this.nothing()) : local, this.at(path));
    } catch (problem) {
      throw new Error(`${path} was not taken: ${problem.message}`, { cause: problem });
    }
  }

  /** An empty file. The client would close the data connection before its TLS handshake is done. */
  async* nothing() {
    const data = this.client.ftp.dataSocket;
    if (data?.secureConnecting) await once(data, 'secureConnect');
  }

  /** Replaces the record in one step, so that it is never served half written. */
  async record(text) {
    try {
      await this.client.uploadFrom(Readable.from([Buffer.from(text)]), `${this.folder}record.json.new`);
      await this.client.rename(`${this.folder}record.json.new`, `${this.folder}record.json`);
    } catch (problem) {
      throw new Error(`The record of ${this.folder} was not taken: ${problem.message}`, { cause: problem });
    }
  }

  async dropSelf() {
    if (this.folder === this.boards) throw new Stop('The boards folder itself is never removed.');
    await this.client.sendIgnoringError(`DELE ${this.folder}record.json.new`);
    await this.client.sendIgnoringError(`DELE ${this.folder}record.json`);
    await this.client.sendIgnoringError(`RMD ${this.folder.slice(0, -1)}`);
  }
}

// Whether any attempt asked the server for a login, and whether it ever gave one.
const logins = { asked: false, given: false };

async function withLogin(settings, boards, folder, task) {
  const client = new Client(settings.timeout);
  try {
    logins.asked = true;
    await client.access(settings.access);
    logins.given = true;
    const { authorized, authorizationError } = client.ftp.socket;
    say(`Logged in. A check of the server's certificate would have ${authorized ? 'passed' : `failed: ${shown(authorizationError)}`}.`);
    return await task(new Remote(client, boards, folder));
  } finally {
    client.close();
  }
}

/**
 * The files of a local folder, sorted by path, each with its size and hash. Throws a Stop over anything that is no
 * regular file or has no path of this folder.
 */
async function localFiles(folder) {
  const files = [];
  for (const entry of await readdir(folder, { recursive: true, withFileTypes: true })) {
    if (entry.isDirectory()) continue;
    const local = `${entry.parentPath}/${entry.name}`;
    const path = relative(folder, local).replaceAll(sep, '/');
    if (!entry.isFile() || !isOwn(path)) throw new Stop(`Not a file to publish: ${shown(path)}`);
    const bytes = await readFile(local);
    files.push({ path, size: bytes.length, sha256: sha256(bytes) });
  }
  return files.sort((a, b) => (a.path < b.path ? -1 : 1));
}

/** A served record, or null when it is not one: then nothing is known about what stands in the folder. */
function readRecord(bytes) {
  try {
    const record = JSON.parse(bytes.toString('utf8'));
    const good = typeof record.complete === 'boolean' && Array.isArray(record.files) && record.files.every((file) =>
      isOwn(file.path) && Number.isInteger(file.size) && (file.sha256 === null || /^[0-9a-f]{64}$/.test(file.sha256)));
    return good ? record : null;
  } catch {
    return null;
  }
}

/** What the site serves at the folder's address. */
class Site {
  constructor(address) { Object.assign(this, { address, asked: 0 }); }

  /**
   * One answer of the site, whatever its status; a redirect is not followed. Up to three attempts of 30 seconds each,
   * two seconds apart: a status from 500 on, or no answer, is tried again. The third such status is returned, and a
   * third silence throws. The query makes each address a new one, for which no cache holds an answer.
   */
  async ask(method, path) {
    for (let time = 1; ; time += 1) {
      this.asked += 1;
      const url = `${this.address}${path.split('/').map(encodeURIComponent).join('/')}?${process.pid}-${Date.now()}-${this.asked}`;
      try {
        const answer = await fetch(url, {
          method, redirect: 'manual', headers: { 'accept-encoding': 'identity' }, signal: AbortSignal.timeout(30_000),
        });
        const body = Buffer.from(await answer.arrayBuffer());
        if (answer.status < 500 || time === 3) return { status: answer.status, headers: answer.headers, body };
      } catch (problem) {
        if (time === 3) throw new Error(`The site gave no answer for ${shown(path)}: ${shown(problem.cause?.code ?? problem.name)}`);
      }
      await pause(2000);
    }
  }

  /**
   * Those of the items that fail a test, in no certain order, eight asked about at a time. The test gets the answer to
   * HEAD for the item's path, and the item, and may ask the site more by itself.
   */
  async failing(items, pathOf, holds) {
    const queue = [...items];
    const failing = [];
    await Promise.all(Array.from({ length: 8 }, async () => {
      for (let item = queue.shift(); item !== undefined; item = queue.shift()) {
        if (!await holds(await this.ask('HEAD', pathOf(item)), item)) failing.push(item);
      }
    }));
    return failing;
  }

  async serves(text) {
    const { status, body } = await this.ask('GET', 'record.json');
    if (status !== 200 || !body.equals(Buffer.from(text))) {
      throw new Error(`${this.address} does not serve the record just sent (${status}).`);
    }
  }

  /** Those of the files that are not served whole: `200` and the size that was sent. */
  notWhole(files) {
    return this.failing(files, ({ path }) => path, async ({ status, headers }, { path, size }) => {
      if (status !== 200) return false;
      if (headers.has('content-length')) return Number(headers.get('content-length')) === size;
      // An answer to HEAD need not name the length, so the file itself is asked for and counted.
      const whole = await this.ask('GET', path);
      return whole.status === 200 && whole.body.length === size;
    });
  }

  /** Those of the paths that do not answer 404. */
  stillThere(paths) { return this.failing(paths, (path) => path, ({ status }) => status === 404); }
}

/** How many paths, and the first few of them. */
const some = (paths) => `${paths.length}: ${paths.slice(0, 3).map(shown).join(', ')}${paths.length > 3 ? ', …' : ''}`;

/**
 * Up to one attempt more than there are waits, which are 30 and 120 seconds. An attempt that throws is tried again; a
 * Stop is not. Each attempt is told whether it is the last one.
 */
async function attempts(attempt) {
  const waits = (env.WAITS ?? '30 120').split(' ').filter(Boolean).map(Number);
  for (let number = 1; ; number += 1) {
    try {
      return await attempt(number > waits.length);
    } catch (problem) {
      if (problem instanceof Stop || number > waits.length) throw problem;
      say(`Attempt ${number} failed: ${shown(problem.message)}. The next one starts in ${waits[number - 1]} seconds.`);
      await pause(waits[number - 1] * 1000);
    }
  }
}

/**
 * Sends what differs, deletes what left, and confirms both by what the site serves.
 * Returns what the site still serves wrongly after the last attempt as a trouble, or null. Throws when that attempt
 * could not be finished.
 */
async function publish({ settings, boards, folder, site, former, about, source, whole }) {
  const files = await localFiles(source);
  const folders = foldersOf(files.map((file) => file.path));
  const now = new Set(files.map((file) => file.path));
  const formerFiles = former?.files ?? [];
  // What stands there for certain: a file without a hash was being sent or deleted when a run broke off.
  const sure = new Map(formerFiles.filter((file) => !whole && file.sha256 !== null).map((file) => [file.path, file.sha256]));
  const pending = new Set(files.filter((file) => sure.get(file.path) !== file.sha256));
  const sureFolders = foldersOf([...sure.keys()]);
  const make = folders.filter((path) => !sureFolders.includes(path));
  const gone = formerFiles.filter((file) => !now.has(file.path)).map((file) => ({ ...file, sha256: null }));
  const goneFolders = foldersOf(formerFiles.map((file) => file.path)).filter((path) => !folders.includes(path)).reverse();
  // A path that turned from a file into a folder, or the other way round, still answers.
  const leaving = [
    ...gone.map((file) => file.path).filter((path) => !folders.includes(path)),
    ...goneFolders.filter((path) => !now.has(path)).map((path) => `${path}/`),
  ];
  const record = (complete, listed) => JSON.stringify({ complete, ...about, files: listed });
  say(`${files.length} files: ${pending.size} to send, ${gone.length} files and ${goneFolders.length} folders to delete, ${make.length} folders to make.`);

  return attempts((last) => withLogin(settings, boards, folder, async (remote) => {
    const unfinished = record(false, [...files.map((file) => (pending.has(file) ? { ...file, sha256: null } : file)), ...gone]);
    await remote.makeSelf();
    await remote.record(unfinished);
    await site.serves(unfinished); // before anything else: this folder is the one at that address
    for (const file of gone) await remote.dropFile(file.path);
    for (const path of goneFolders) await remote.dropFolder(path);
    for (const path of make) await remote.make(path);
    for (const file of pending) {
      await remote.send(`${source}/${file.path}`, file.path, file.size);
      pending.delete(file);
    }
    // The record of what now stands there says what the site has shown.
    const still = await site.stillThere(leaving);
    const amiss = await site.notWhole(files);
    amiss.forEach((file) => pending.add(file));
    const complete = still.length === 0 && amiss.length === 0;
    const left = complete ? [] : gone;
    const finished = record(complete, [...files.map((file) => (pending.has(file) ? { ...file, sha256: null } : file)), ...left]);
    await remote.record(finished);
    await site.serves(finished);
    if (complete) return null;
    const message = [
      amiss.length > 0 ? `The site does not serve as sent ${some(amiss.map((file) => file.path))}.` : '',
      still.length > 0 ? `The site still serves what has left, ${some(still)}.` : '',
    ].filter(Boolean).join(' ');
    if (last) return { kind: 'site', message };
    throw new Error(message);
  }));
}

/** Deletes a copy with its folder, and confirms that its address answers no more. Throws when it could not. */
async function remove({ settings, boards, folder, site, former }) {
  const files = (former?.files ?? []).map((file) => file.path);
  const folders = foldersOf(files).reverse();
  const inside = [...files, ...folders.map((path) => `${path}/`)];
  const all = [...inside, 'record.json', ''];
  say(`${files.length} files and ${folders.length} folders to delete.`);
  await attempts(async () => {
    if ((await site.stillThere(all)).length === 0) return;
    await withLogin(settings, boards, folder, async (remote) => {
      if (former !== null) {
        await remote.record(JSON.stringify({ ...former, complete: false, files: former.files.map((file) => ({ ...file, sha256: null })) }));
        for (const path of files) await remote.dropFile(path);
        for (const path of folders) await remote.dropFolder(path);
        // The record goes last: until then it says what may still stand here.
        const still = await site.stillThere(inside);
        if (still.length > 0) throw new Error(`The site still serves ${some(still)}`);
      }
      await remote.dropSelf();
    });
    const still = await site.stillThere(all);
    if (still.length > 0) {
      throw new Error(`The site still answers for ${some(still)}. What stands in ${folder} without being in its record has to be deleted on the host.`);
    }
  });
}

async function main() {
  const plan = JSON.parse(await readFile(`${work}/plan.json`, 'utf8'));
  const boards = plan.boardsDir;
  // An absolute path that ends with /boards/, with no empty part, no "." or ".." and no control character in it. Every
  // command to the server names this folder or something below it.
  if (!/^(?:\/[^/\x00-\x1f\x7f]+)*\/boards\/$/.test(boards) || /\/\.{1,2}\//.test(boards)) {
    throw new Stop(`Not the boards folder: ${shown(boards)}`);
  }
  if (copy !== '' && !isCopyName) throw new Stop(`Not the name of a copy: ${shown(copy)}`);
  const planned = copy === '' ? null : plan.repositories.find((repository) => repository.name === copy);
  if (copy !== '' && !['publish', 'remove'].includes(planned?.action)) throw new Stop(`Nothing is planned for ${copy}.`);

  const settings = login();
  const folder = copy === '' ? boards : `${boards}${copy}/`;
  const site = new Site(`${env.SITE_URL.replace(/\/+$/, '')}/boards/${copy === '' ? '' : `${copy}/`}`);

  const answer = await site.ask('GET', 'record.json');
  if (answer.status !== 200 && answer.status !== 404) throw new Stop(`The site answered ${answer.status} for the record of ${site.address}`);
  const standing = answer.status === 200 ? sha256(answer.body) : null;
  if (standing !== (planned === null ? plan.index : planned.record)) {
    throw new Stop('Something was published after this run compared. Start the workflow again.');
  }
  const former = standing === null ? null : readRecord(answer.body);

  if (planned?.action === 'remove') {
    // The record stays as well: it may only be served wrongly, and without it a later run knows no more.
    if (standing !== null && former === null) {
      throw new Stop(`The record of this copy cannot be used, so which files belong to it is not known, and nothing was deleted. The copy stays public until ${folder} is deleted on the host.`);
    }
    await remove({ settings, boards, folder, site, former });
    return { result: 'removed', trouble: null };
  }
  let about;
  if (planned === null) {
    const copies = JSON.parse(await readFile(`${work}/copies.json`, 'utf8'));
    if (standing === null && !copies.some((entry) => entry.commit !== null)) {
      say('No copy was published, so the index is not sent.');
      return { result: 'published', trouble: null };
    }
    about = { made: plan.made, pageMaker: plan.pageMaker, copies };
  } else {
    const { owner, name, branch, commit, plans, dashboards } = planned;
    about = { made: plan.made, pageMaker: plan.pageMaker, owner, name, branch, commit, plans, dashboards };
  }
  const source = planned === null ? `${work}/index` : `${work}/copies/${copy}`;
  const whole = plan.resend === 'all' || (copy !== '' && plan.resend === copy);
  const trouble = await publish({ settings, boards, folder, site, former, about, source, whole });
  return { result: 'published', trouble };
}

let outcome;
try {
  outcome = await main();
} catch (problem) {
  outcome = { result: 'failed', trouble: { kind: 'upload', message: String(problem.message) } };
}
if (outcome.trouble) complain(`${copy || 'index'}: ${outcome.trouble.message}`);
say(`${copy || 'index'}: ${outcome.result}`);
if (isCopyName) {
  await mkdir(`${work}/results`, { recursive: true });
  await writeFile(`${work}/results/copy-${copy}.json`, JSON.stringify({ name: copy, ...outcome }));
}
// 2: the server gave no login at all, so the next folder need not be tried.
process.exitCode = outcome.trouble === null ? 0 : (logins.asked && !logins.given ? 2 : 1);
