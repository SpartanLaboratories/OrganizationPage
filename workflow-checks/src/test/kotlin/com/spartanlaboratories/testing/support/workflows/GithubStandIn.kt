package com.spartanlaboratories.testing.support.workflows

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

/**
 * One answer of GitHub to `curl`.
 *
 * @property status the HTTP status, or 0 for no answer at all.
 * @property body the body.
 * @property headers the headers that matter to the test.
 */
data class GithubAnswer(val status: Int, val body: String = "{}", val headers: Map<String, String> = emptyMap())

/**
 * What a test commits at one path.
 *
 * @property content the file's bytes, or for a symbolic link its target.
 * @property mode the git mode; `160000` commits a submodule and leaves [content] unused.
 */
class Committed(val content: ByteArray, val mode: String = "100644") {
    constructor(text: String, mode: String = "100644") : this(text.toByteArray(), mode)
}

/**
 * GitHub for the scripts a [ScriptRunner] starts. `curl` gets answers for `api.github.com` and `github.com` from a
 * table and reaches every other address itself; `git` reads local bare repositories in place of `github.com`; `sleep`
 * returns at once. Written down are the calls of `curl` for GitHub, of `git ls-remote` and `git fetch`, and of `sleep`.
 *
 * @param runner whose scripts are to see it.
 */
class GithubStandIn(private val runner: ScriptRunner) {
    init {
        runner.needs("curl")
        runner.standIn(
            "curl",
            """
            url="${'$'}{!#}"
            case "${'$'}url" in
              https://api.github.com/* | https://github.com/*) ;;
              *) real "${'$'}@" ;;
            esac
            follow=no body=/dev/null head=/dev/null
            while (( ${'$'}# > 0 )); do
              case "${'$'}1" in
                -o) body="${'$'}2"; shift ;;
                -D) head="${'$'}2"; shift ;;
                -w | --max-time) shift ;;
                -H) sent="${'$'}(cat)"; shift ;;
                --location) follow=yes ;;
                --*) ;;
                -*L*) follow=yes ;;
              esac
              shift
            done
            log "${'$'}url"
            printf '%s\n' "${'$'}url ${'$'}sent" >> "${'$'}home/sent.log"
            # The answers to one address are files numbered from 1; the last one is given again and again.
            answer() {
              folder="${'$'}home/answers/${'$'}{1//[^A-Za-z0-9.-]/_}"
              [[ -d "${'$'}folder" ]] || return 1
              count="${'$'}(( ${'$'}(cat "${'$'}folder/count" 2> /dev/null || echo 0) + 1 ))"
              [[ -e "${'$'}folder/${'$'}count" ]] || count="${'$'}(( count - 1 ))"
              echo "${'$'}count" > "${'$'}folder/count"
              status="${'$'}(head -n 1 "${'$'}folder/${'$'}count")"
              sed -e '1d' -e '/^$/,${'$'}d' "${'$'}folder/${'$'}count" > "${'$'}head"
              sed -e '1,/^$/d' "${'$'}folder/${'$'}count" > "${'$'}body"
            }
            answer "${'$'}url" || { printf 000; exit 6; }
            if [[ "${'$'}follow" == yes && "${'$'}status" == 30? ]]; then
              answer "${'$'}(sed -n 's/^location: //p' "${'$'}head")" || { printf 000; exit 6; }
            fi
            printf '%s' "${'$'}status"
            [[ "${'$'}status" != 000 ]] || exit 28
            """,
        )
        runner.standIn(
            "git",
            """
            for word in "${'$'}@"; do
              case "${'$'}word" in
                ls-remote | fetch)
                  log "${'$'}*"
                  if [[ -s "${'$'}home/fail-${'$'}word" ]]; then sed -i 1d "${'$'}home/fail-${'$'}word"; exit 128; fi
                  ;;
              esac
            done
            real -c "url.file://${'$'}home/github/.insteadOf=https://github.com/" "${'$'}@"
            """,
        )
        runner.standIn("sleep", "log \"${'$'}*\"")
    }

    /** What was sent with each request, as the address and the header. */
    val sent: List<String> get() = runner.standInFile("sent.log").readLines()

    /**
     * Says what one address answers.
     *
     * @param url the address.
     * @param answers the answers in turn; the last one is given from then on.
     */
    fun answer(url: String, vararg answers: GithubAnswer) {
        val folder = runner.standInFile("answers/${url.replace(Regex("[^A-Za-z0-9.-]"), "_")}/1").parentFile
        folder.listFiles().orEmpty().forEach(File::delete)
        answers.forEachIndexed { at, answer ->
            val headers = answer.headers.map { (name, value) -> "$name: $value\n" }.joinToString("")
            folder.resolve("${at + 1}").writeText("${answer.status.toString().padStart(3, '0')}\n$headers\n${answer.body}")
        }
    }

    /**
     * Says what the API answers about a repository.
     *
     * @param repository its owner and name with a slash between them.
     * @param answers the answers in turn; the last one is given from then on.
     */
    fun api(repository: String, vararg answers: GithubAnswer) = answer("https://api.github.com/repos/$repository", *answers)

    /**
     * Says what git's door answers about a repository when `curl` asks there.
     *
     * @param repository its owner and name with a slash between them.
     * @param statuses the statuses in turn; the last one is given from then on.
     */
    fun door(repository: String, vararg statuses: Int) =
        answer("https://github.com/$repository.git/info/refs?service=git-upload-pack", *statuses.map { GithubAnswer(it, "") }.toTypedArray())

    /**
     * The API's answer about a repository anyone can read.
     *
     * @param repository its owner and name with a slash between them.
     * @param branch its default branch.
     * @return the answer.
     */
    fun publicAnswer(repository: String, branch: String = "main") = GithubAnswer(
        200,
        //language=JSON
        """{"full_name": "$repository", "private": false, "visibility": "public", "disabled": false, "default_branch": "$branch"}""",
    )

    /**
     * Makes the next calls of one git command fail.
     *
     * @param command `ls-remote` or `fetch`.
     * @param times how many calls.
     */
    fun gitFails(command: String, times: Int) = runner.standInFile("fail-$command").writeText("x\n".repeat(times))

    /**
     * Makes a public repository with one commit, or puts a new commit in the place of what its branch holds. No
     * commit has a parent. Both doors answer for it as usual.
     *
     * @param repository its owner and name with a slash between them.
     * @param files what the commit holds, by path. Any name git can store is possible.
     * @param branch its default branch.
     * @return the commit.
     */
    fun publish(repository: String, files: Map<String, Committed>, branch: String = "main"): String {
        val bare = emptyRepository(repository, branch)
        val commit = git(bare, "commit-tree", tree(bare, files), "-m", "a commit").trim()
        git(bare, "update-ref", "refs/heads/$branch", commit)
        return commit
    }

    /**
     * Makes a public repository without a commit, or leaves it when it is there.
     *
     * @param repository its owner and name with a slash between them.
     * @param branch its default branch.
     * @return the bare repository.
     */
    fun emptyRepository(repository: String, branch: String = "main"): File {
        val bare = runner.standInFile("github/$repository.git/HEAD").parentFile
        git(bare, "init", "--quiet", "--bare", ".")
        git(bare, "symbolic-ref", "HEAD", "refs/heads/$branch")
        git(bare, "config", "uploadpack.allowFilter", "true")
        git(bare, "config", "uploadpack.allowAnySHA1InWant", "true")
        api(repository, publicAnswer(repository, branch))
        return bare
    }

    /**
     * The id of a folder in a repository's default branch.
     *
     * @param repository its owner and name with a slash between them.
     * @param path the folder.
     * @return the git tree id.
     */
    fun treeOf(repository: String, path: String): String =
        git(runner.standInFile("github/$repository.git/HEAD").parentFile, "rev-parse", "HEAD:$path").trim()

    private fun tree(bare: File, files: Map<String, Committed>): String {
        val (here, below) = files.entries.partition { '/' !in it.key }
        val entries = here.map { (name, file) ->
            if (file.mode == "160000") "160000 commit ${"1".repeat(40)}\t$name"
            else "${file.mode} blob ${git(bare, "hash-object", "-w", "--stdin", input = file.content).trim()}\t$name"
        } + below.groupBy { it.key.substringBefore('/') }.map { (name, inside) ->
            "040000 tree ${tree(bare, inside.associate { it.key.substringAfter('/') to it.value })}\t$name"
        }
        return git(bare, "mktree", "-z", "--missing", input = entries.joinToString("") { "$it\u0000" }.toByteArray()).trim()
    }

    private fun git(folder: File, vararg arguments: String, input: ByteArray = ByteArray(0)): String {
        val process = ProcessBuilder(listOf("git") + arguments).directory(folder).apply {
            environment().apply {
                keys.filter { it.startsWith("GIT_") }.forEach(::remove)
                put("GIT_CONFIG_NOSYSTEM", "1")
                put("GIT_CONFIG_GLOBAL", "/dev/null")
                listOf("AUTHOR", "COMMITTER").forEach {
                    put("GIT_${it}_NAME", "A Tester")
                    put("GIT_${it}_EMAIL", "tester@example.invalid")
                }
            }
        }.start()
        process.outputStream.use { it.write(input) }
        val output = process.inputStream.bufferedReader().readText()
        check(process.waitFor() == 0) { "git ${arguments.joinToString(" ")}: ${process.errorStream.bufferedReader().readText()}" }
        return output
    }
}
