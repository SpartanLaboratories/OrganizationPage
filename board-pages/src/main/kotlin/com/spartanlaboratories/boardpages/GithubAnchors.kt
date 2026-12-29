package com.spartanlaboratories.boardpages

// What GitHub keeps of a heading: letters, marks, numbers, connectors such as the underscore, spaces and hyphens.
//language=RegExp
private val dropped = Regex("""[^\p{L}\p{M}\p{N}\p{Pc} -]""")

/**
 * The anchor GitHub gives a heading, before repeats are told apart. Pure.
 *
 * @param text the heading's text without its markup.
 * @return the text in lower case, without punctuation, its spaces as hyphens. Empty when nothing is left of it.
 */
internal fun githubSlug(text: String): String = text.lowercase().replace(dropped, "").replace(' ', '-')

/**
 * Hands out the anchors of one document's headings, each only once, as GitHub does. It remembers what it handed out,
 * so each document needs its own, and one thread uses it.
 */
internal class Anchors {
    private val repeats = mutableMapOf<String, Int>()

    /**
     * The anchor of the document's next heading.
     *
     * @param headingText the heading's text without its markup.
     * @return its [githubSlug], or, where an earlier heading has that, the slug with the first number that is free.
     */
    fun next(headingText: String): String {
        val slug = githubSlug(headingText)
        var anchor = slug
        while (anchor in repeats) {
            val repeat = repeats.getValue(slug) + 1
            repeats[slug] = repeat
            anchor = "$slug-$repeat"
        }
        repeats[anchor] = 0
        return anchor
    }
}
