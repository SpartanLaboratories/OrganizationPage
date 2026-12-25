package com.spartanlaboratories.testing.deterministic.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlaboratories.buildlogic.FloorScan
import com.spartanlaboratories.buildlogic.JavaFloorScan
import com.spartanlaboratories.buildlogic.LibraryVariant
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

class JavaFloorScanTest {
    @TempDir lateinit var directory: File

    @Test
    fun aJavaReleaseHasItsClassFileMajorVersion() {
        assertEquals(listOf(55, 61, 65), listOf(11, 17, 21).map(JavaFloorScan::classFileMajor))
    }

    @Test
    fun aFolderAndAJarOfTheSameClassesScanAlike() {
        val classes = arrayOf(
            "a/Old.class" to classHeader(52),
            "a/Floor.class" to classHeader(65),
            "a/New.class" to classHeader(66),
            "a/notes.txt" to ByteArray(1),
        )
        val scans = listOf(directory.resolve("f/out").withFiles(*classes), directory.resolve("j/out").asJar(*classes))
            .map { JavaFloorScan.classFiles(it, javaFloor = 21).getOrThrow() }

        val expected = FloorScan(3, listOf("out!a/New.class: class-file major 66 (Java 22), above 65 (Java 21)"))
        assertEquals(listOf(expected, expected), scans)
    }

    @Test
    fun aClassForANewerRuntimeAloneIsLeftOut() {
        val jar = directory.resolve("multi.jar")
            .asJar("A.class" to classHeader(52), "META-INF/versions/25/A.class" to classHeader(69))

        assertEquals(FloorScan(1, emptyList()), JavaFloorScan.classFiles(jar, javaFloor = 21).getOrThrow())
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

    @Test
    fun aVariantMustDeclareTheFloorItself() {
        val variants = listOf(
            LibraryVariant("same", 21),
            LibraryVariant("older", 17),
            LibraryVariant("newer", 23),
            LibraryVariant("none", null),
        )

        assertEquals(
            FloorScan(
                4,
                listOf(
                    "variant 'older' declares org.gradle.jvm.version 17, not 21",
                    "variant 'newer' declares org.gradle.jvm.version 23, not 21",
                    "variant 'none' declares org.gradle.jvm.version nothing, not 21",
                ),
            ),
            JavaFloorScan.variants(variants, javaFloor = 21),
        )
    }

    @Test
    fun scansAddUp() {
        val one = FloorScan(1, listOf("a"))

        assertEquals(FloorScan(3, listOf("a", "b")), one + FloorScan(2, listOf("b")))
        assertEquals(one, one + FloorScan.EMPTY)
    }
}
