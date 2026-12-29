package com.spartanlaboratories.testing.gating.workflows

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
import java.security.MessageDigest
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertContains
import kotlin.test.assertEquals
//endregion

/**
 * Holds the committed FTP client to the package it was taken from. It handles the login of the live site, so a changed
 * byte in it, or a version its name does not say, must not pass unseen.
 */
class UploadClientTest {
    private val version = "6.2.8"
    private val folder = File("../.github/scripts/boards/basic-ftp-$version")

    /** The files of the npm package basic-ftp 6.2.8 with their SHA-256. */
    private val published = mapOf(
        "LICENSE.txt" to "5b417c1f5ee996875e86b4959851c94e102edbbb3c68199bd3336c7351c924f9",
        "dist/Client.js" to "34a7f0b413c0752bdea61b66dd4f9032cb20ae2af4e9f389947c295f6e220263",
        "dist/FileInfo.js" to "b8e05da56246c3d33f1ad4ebba1e17ef69c5895413bc2e49c5309472c42b6992",
        "dist/FtpContext.js" to "eef936fb134bf385501d04744fcbcb1985003c3360c472abe11f2b316c9b3c01",
        "dist/ProgressTracker.js" to "c24792e9957fb9b5c6b985e5dcde22e4d25b314c2276e85ad195740676bba97c",
        "dist/StringEncoding.js" to "d43aa81f5bc89faa359e0f97c814ba25155591ff078fbb9bfd40f8c7c9683230",
        "dist/StringWriter.js" to "acb077b15a2f5da70ec42c03c6ffef165c947074acdad2b613baefa9051c2807",
        "dist/TransferWatchdog.js" to "39cbd3e2d5c99332feccbe253860607736c5c527592d54890767eb4c58e9acdf",
        "dist/index.js" to "57faf343eb71894b9b002449ca5f69d5055bdb3bbe1af5e8ba763d34a2798e30",
        "dist/netUtils.js" to "087b7f6fb47445b7b194ca885c4d34f2977c0d8a55e814a0d3824129f52513e3",
        "dist/parseControlResponse.js" to "671b83a960e9ec266ee38c30f80835b8defdaf46daa7f36d9ee764626654331b",
        "dist/parseList.js" to "36a4a3d0c17498c8716b90400c2242efa84848cfc9bb8549777a95589df04766",
        "dist/parseListDOS.js" to "a902206c12ab1f8bf7360e5c143d02772e11747a4545a18d177507c5ac5a2cdf",
        "dist/parseListMLSD.js" to "a04b9c0a2275ef9a40153b0266b06e8ecd98c4f84d5810fe4cd754e998270805",
        "dist/parseListUnix.js" to "6596240aaaf766b5c9aa6b14f05cbefb734d8bc4b7dc5e3ac4688f9cabf32e33",
        "dist/safePathNames.js" to "2adda3e5f5ec8994e45a3aae95f34342b2ab24057ac26d1b740885190d1f7f0a",
        "dist/transfer.js" to "1a4701aadcc95e63b3f3eab6d044b821040b6d0c6acf5fdba300e16819706a42",
    )

    @Test
    fun everyFileIsAsPublished() {
        val files = folder.walkTopDown().filter { it.isFile }.associateBy { it.relativeTo(folder).invariantSeparatorsPath }
        assertEquals(published.keys + "package.json", files.keys)
        published.forEach { (path, expected) ->
            val hash = MessageDigest.getInstance("SHA-256").digest(files.getValue(path).readBytes()).joinToString("") { "%02x".format(it) }
            assertEquals(expected, hash, path)
        }
    }

    @Test
    fun theDependencyNamesTheVersionOfTheFolder() {
        //language=RegExp
        val dependencies = Regex(""""dependencies": \{ "basic-ftp": "([^"]+)" \}""")
        val text = folder.resolve("package.json").readText()
        assertEquals(version, dependencies.find(text)?.groupValues?.get(1), text)
        // Without a type, Node reads the client as the CommonJS it is.
        assertEquals(false, "\"type\"" in text)
    }

    @Test
    fun theLicenceStandsBesideIt() = assertContains(folder.resolve("LICENSE.txt").readText(), "Permission is hereby granted")
}
