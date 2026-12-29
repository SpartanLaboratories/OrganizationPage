// Leads the links of a published board or page to where their target stands: a copy on this site, or the file on
// GitHub. The list below names every repository that has a copy. Only href attributes are changed.
(() => {
  'use strict';
  const copies = /* copies */ [];
  const byName = new Map(copies.map((copy) => [copy.name.toLowerCase(), copy]));
  const selector = 'a[href], area[href]';
  const kept = ['docs/plans', 'docs/dashboards'];
  const own = ['', 'index.html', 'docs', 'docs/', 'docs/index.html'];
  const inside = (path) => kept.some((folder) => path === folder || path.startsWith(`${folder}/`));
  const encoded = (path) => path.split('/').map(encodeURIComponent).join('/');

  // Rule 1: under /boards/<repository>/, outside the two folders.
  function toGitHub(url) {
    const [, boards, name = '', ...rest] = url.pathname.split('/');
    const copy = boards === 'boards' && byName.get(decodeURIComponent(name).toLowerCase());
    const path = rest.join('/');
    if (!copy || own.includes(path) || inside(decodeURIComponent(path))) return null;
    const kind = path.endsWith('/') ? 'tree' : 'blob';
    return `https://github.com/${copy.owner}/${copy.name}/${kind}/${encoded(copy.branch)}/`
      + `${path}${url.search}${url.hash}`;
  }

  // Rule 2: a GitHub address of something a copy holds.
  function toCopy(url) {
    // A query or a line anchor such as #L12 asks for a view that only GitHub has.
    if (url.hostname !== 'github.com' || url.search || /^#L\d/.test(url.hash)) return null;
    const [, owner = '', name = '', kind, ...rest] = url.pathname.split('/');
    if (kind !== 'blob' && kind !== 'tree') return null;
    const copy = byName.get(name.toLowerCase());
    if (!copy || copy.owner.toLowerCase() !== owner.toLowerCase()) return null;
    const branch = copy.branch.split('/');
    if (!branch.every((part, at) => decodeURIComponent(rest[at] ?? '') === part)) return null;
    const path = rest.slice(branch.length);
    if (!inside(path.map(decodeURIComponent).join('/'))) return null;
    return `/boards/${encodeURIComponent(copy.name)}/${path.join('/')}${url.hash}`;
  }

  function rewrite(link) {
    const written = link.getAttribute('href');
    if (written === null) return;
    let wanted = null;
    try {
      const url = new URL(written, document.baseURI);
      wanted = url.origin === location.origin ? toGitHub(url) : toCopy(url);
    } catch {
      return; // an address that cannot be read stays as it is
    }
    if (wanted !== null && wanted !== written) link.setAttribute('href', wanted);
  }

  function sweep(element) {
    if (element.matches(selector)) rewrite(element);
    element.querySelectorAll(selector).forEach(rewrite);
  }

  new MutationObserver((changes) => {
    for (const change of changes) {
      if (change.type === 'attributes') {
        if (change.target.matches(selector)) rewrite(change.target);
      } else {
        change.addedNodes.forEach((node) => { if (node.nodeType === 1) sweep(node); });
      }
    }
  }).observe(document.documentElement,
    { subtree: true, childList: true, attributes: true, attributeFilter: ['href'] });
  sweep(document.documentElement);
})();
