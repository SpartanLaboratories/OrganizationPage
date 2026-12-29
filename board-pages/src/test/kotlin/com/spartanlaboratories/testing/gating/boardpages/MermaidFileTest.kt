package com.spartanlaboratories.testing.gating.boardpages

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlaboratories.boardpages.MERMAID_FOLDER
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.security.MessageDigest
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertContains
import kotlin.test.assertEquals
import kotlin.test.assertNotNull
//endregion

/** Mermaid is committed as published, so that every page runs exactly the code that was looked at. */
class MermaidFileTest {
    private val version = "11.17.2"

    private fun committed(name: String): ByteArray =
        assertNotNull(javaClass.getResourceAsStream("/site/$MERMAID_FOLDER/$name"), name).use { it.readBytes() }

    @Test
    fun fileIsTheReleasedOne() {
        val hash = MessageDigest.getInstance("SHA-256").digest(committed("mermaid.min.js")).joinToString("") { "%02x".format(it) }
        assertEquals("581ed7d74bd9048d0e3a91363927d72ef22942d7722546b27f7cc29e35390eb8", hash)
    }

    @Test
    fun versionIsNamedWhereAdvisoriesAreMatched() {
        assertEquals("mermaid-$version", MERMAID_FOLDER)
        assertContains(committed("package.json").decodeToString(), "\"dependencies\": { \"mermaid\": \"$version\" }")
    }

    @Test
    fun licenceStandsBesideIt() {
        assertContains(committed("LICENSE").decodeToString(), "The MIT License (MIT)")
    }
}
