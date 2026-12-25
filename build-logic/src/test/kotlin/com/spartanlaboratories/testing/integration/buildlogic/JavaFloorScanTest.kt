package com.spartanlaboratories.testing.integration.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlaboratories.buildlogic.FloorScan
import com.spartanlaboratories.buildlogic.JavaFloorScan
import com.spartanlaboratories.testing.support.buildlogic.asJar
import com.spartanlaboratories.testing.support.buildlogic.classHeader
import com.spartanlaboratories.testing.support.buildlogic.withFiles
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
import java.io.FileNotFoundException
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertIs
import kotlin.test.assertTrue
import org.junit.jupiter.api.io.TempDir
//endregion

/** The scan of class files in real jars and folders. */
class JavaFloorScanTest {
    @TempDir lateinit var directory: File

    @Test
    fun aFolderAndAJarOfTheSameClassesScanAlike() {
        val classes = arrayOf(
            "a/Old.class" to classHeader(52),
            "a/Floor.class" to classHeader(65),
            // A class with preview features: its minor version must not count.
            "a/New.class" to classHeader(66, minor = 65535),
            "a/notes.txt" to ByteArray(1),
        )
        val scans = listOf(directory.resolve("f/out").withFiles(*classes), directory.resolve("j/out").asJar(*classes))
            .map { JavaFloorScan.classFiles(it, javaFloor = 21).getOrThrow() }

        val expected = FloorScan(3, listOf("out!a/New.class: class-file major 66 (Java 22), above 65 (Java 21)"))
        assertEquals(listOf(expected, expected), scans)
    }

    @Test
    fun aVersionedClassIsLeftOutOnlyWhenItsReleaseIsAboveTheFloor() {
        val versioned = listOf("17/a/A", "21/a/A", "22/a/A", "22/module-info", "next/a/A")
            .map { "META-INF/versions/$it.class" to classHeader(66) }
        val classes = arrayOf("a/A.class" to classHeader(52), *versioned.toTypedArray())
        val violations = listOf("17", "21", "next")
            .map { "out!META-INF/versions/$it/a/A.class: class-file major 66 (Java 22), above 65 (Java 21)" }

        listOf(directory.resolve("f/out").withFiles(*classes), directory.resolve("j/out").asJar(*classes)).forEach {
            val scan = JavaFloorScan.classFiles(it, javaFloor = 21).getOrThrow()

            assertEquals(4, scan.checked, "$it")
            // As sets: a folder gives its files in no fixed order.
            assertEquals(violations.toSet(), scan.violations.toSet(), "$it")
        }
    }

    @Test
    fun aFileThatIsNoClassFileIsAViolation() {
        val folder = directory.resolve("out")
            .withFiles("Text.class" to "not a class".toByteArray(), "Cut.class" to classHeader(65).copyOf(7))

        assertEquals(
            setOf("out!Text.class: not a class file", "out!Cut.class: not a class file"),
            JavaFloorScan.classFiles(folder, javaFloor = 21).getOrThrow().violations.toSet(),
        )
    }

    @Test
    fun aRootThatCannotBeReadIsAFailure() {
        val missing = directory.resolve("missing.jar")
        val broken = directory.withFiles("broken.jar" to ByteArray(4)).resolve("broken.jar")

        assertIs<FileNotFoundException>(JavaFloorScan.classFiles(missing, javaFloor = 21).exceptionOrNull())
        assertTrue(JavaFloorScan.classFiles(broken, javaFloor = 21).isFailure)
    }
}
