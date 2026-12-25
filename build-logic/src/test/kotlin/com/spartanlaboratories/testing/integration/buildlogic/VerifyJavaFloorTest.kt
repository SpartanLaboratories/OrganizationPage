package com.spartanlaboratories.testing.integration.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlaboratories.buildlogic.LibraryVariant
import com.spartanlaboratories.buildlogic.VerifyJavaFloor
import com.spartanlaboratories.testing.support.buildlogic.asJar
import com.spartanlaboratories.testing.support.buildlogic.classHeader
import com.spartanlaboratories.testing.support.buildlogic.inMemoryProject
import com.spartanlaboratories.testing.support.buildlogic.withFiles
//endregion

//region 2. Intended Function
import org.gradle.api.GradleException
import org.gradle.api.InvalidUserDataException
import org.gradle.api.tasks.VerificationException
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
import java.util.zip.ZipException
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertFalse
import kotlin.test.assertIs
import org.junit.jupiter.api.io.TempDir
//endregion

/**
 * The guard task on its own, over class files of a header alone: what it passes, what it fails, what it says and what
 * makes Gradle run it again.
 */
class VerifyJavaFloorTest {
    @TempDir lateinit var directory: File

    //region the guard under test
    private val own by lazy { directory.resolve("classes").withFiles("a/Own.class" to classHeader(65)) }
    private val dependency by lazy {
        directory.resolve("libs/old.jar").asJar("b/Old.class" to classHeader(52), "b/Older.class" to classHeader(50))
    }
    private val declared = listOf("apiElements", "runtimeElements", "mainSourceElements").map { LibraryVariant(it, 21) }
    private val report get() = directory.resolve("report.txt")

    // A module that holds to a Java 21 floor, before the test changes it.
    private fun guard(change: VerifyJavaFloor.() -> Unit = {}): VerifyJavaFloor =
        inMemoryProject(directory).tasks.register("verifyJavaFloor", VerifyJavaFloor::class.java).get().apply {
            javaFloor.set(21)
            classes.from(own)
            runtimeClasspath.from(dependency)
            variants.set(declared)
            report.set(this@VerifyJavaFloorTest.report)
            change()
        }

    private fun findingsOf(change: VerifyJavaFloor.() -> Unit): List<String> {
        val lines = assertFailsWith<VerificationException> { guard(change).verify() }.message.orEmpty().lines()
        assertEquals(":verifyJavaFloor: the module breaks its $HELD:", lines.first())
        return lines.drop(1)
    }
    //endregion

    //region the floor
    @Test
    fun aModuleAtItsFloorPassesAndIsReported() {
        guard { classes.from(directory.resolve("no-java-source")) }.verify()

        assertEquals("$HELD: 1 classes, 2 runtime dependency classes, 3 variants\n", report.readText())
    }

    @Test
    fun theOrganizationsLowestFloorIsAccepted() {
        guard {
            javaFloor.set(11)
            classes.setFrom(directory.resolve("java-11").withFiles("a/Own.class" to classHeader(55)))
            variants.set(listOf(LibraryVariant("apiElements", 11)))
        }.verify()

        assertEquals(
            "Java 11 floor (class-file major 55, org.gradle.jvm.version 11): " +
                "1 classes, 2 runtime dependency classes, 1 variants\n",
            report.readText(),
        )
    }

    @Test
    fun aFloorBelowTheOrganizationsIsRefused() {
        val failure = assertFailsWith<InvalidUserDataException> { guard { javaFloor.set(10) }.verify() }

        assertEquals(
            ":verifyJavaFloor: the Java floor is 10, and the organization allows none below 11",
            failure.message,
        )
    }
    //endregion

    //region what fails
    @Test
    fun aClassAboveTheFloorFails() {
        own.withFiles("a/New.class" to classHeader(66))

        assertEquals(
            listOf("  - classes!a/New.class: class-file major 66 (Java 22), above 65 (Java 21)"),
            findingsOf {},
        )
    }

    @Test
    fun aDependencyAboveTheFloorFails() {
        val tooNew = directory.resolve("libs/too-new.jar").asJar("c/New.class" to classHeader(69))

        assertEquals(
            listOf("  - too-new.jar!c/New.class: class-file major 69 (Java 25), above 65 (Java 21)"),
            findingsOf { runtimeClasspath.from(tooNew) },
        )
    }

    @Test
    fun everyFolderAndEveryDependencyIsChecked() {
        val newer = directory.resolve("newer").withFiles("a/New.class" to classHeader(66))
        val tooNew = directory.resolve("libs/too-new.jar").asJar("c/New.class" to classHeader(69))

        assertEquals(
            listOf(
                "  - newer!a/New.class: class-file major 66 (Java 22), above 65 (Java 21)",
                "  - too-new.jar!c/New.class: class-file major 69 (Java 25), above 65 (Java 21)",
            ),
            // The one above the floor comes first, so the scan of the one after it must not take its place.
            findingsOf {
                classes.setFrom(newer, own)
                runtimeClasspath.setFrom(tooNew, dependency)
            },
        )
    }

    @Test
    fun aVariantOfAnotherReleaseOrOfNoneFails() {
        assertEquals(
            listOf(
                "  - variant 'jvmApiElements' declares org.gradle.jvm.version nothing, not 21",
                "  - variant 'jvmRuntimeElements' declares org.gradle.jvm.version 23, not 21",
            ),
            findingsOf {
                variants.addAll(LibraryVariant("jvmApiElements", null), LibraryVariant("jvmRuntimeElements", 23))
            },
        )
    }

    @Test
    fun aModuleWithNothingToCheckFails() {
        assertEquals(
            listOf("  - no class to check", "  - no variant to check"),
            findingsOf {
                classes.setFrom(directory.resolve("no-classes"))
                variants.empty()
            },
        )
    }

    @Test
    fun aDependencyThatCannotBeReadFails() {
        val broken = directory.withFiles("libs/broken.jar" to ByteArray(4)).resolve("libs/broken.jar")

        val failure = assertFailsWith<GradleException> { guard { runtimeClasspath.from(broken) }.verify() }

        assertEquals(":verifyJavaFloor: cannot read $broken", failure.message)
        assertIs<ZipException>(failure.cause)
    }

    @Test
    fun aDependencyThatIsMissingFails() {
        val missing = directory.resolve("libs/missing.jar")

        val failure = assertFailsWith<GradleException> { guard { runtimeClasspath.from(missing) }.verify() }

        assertEquals(":verifyJavaFloor: cannot read $missing", failure.message)
    }

    @Test
    fun theListOfFindingsStopsAtTwenty() {
        val findings = findingsOf { variants.addAll((1..25).map { LibraryVariant("v$it", null) }) }

        assertEquals(21, findings.size)
        assertEquals("  - and 5 more", findings.last())
    }
    //endregion

    //region the report and what Gradle tracks
    @Test
    fun aFailureLeavesNoReportOfAnEarlierPass() {
        guard().verify()
        own.withFiles("a/New.class" to classHeader(66))

        findingsOf {}
        assertFalse(report.exists())
    }

    @Test
    fun aRunThatCannotReadADependencyLeavesNoReportOfAnEarlierPass() {
        guard().verify()

        assertFailsWith<GradleException> {
            guard { runtimeClasspath.from(directory.resolve("libs/missing.jar")) }.verify()
        }
        assertFalse(report.exists())
    }

    @Test
    fun gradleTracksAllItReadsAndWrites() {
        val guard = guard()

        assertEquals(setOf(own, dependency), guard.inputs.files.files)
        assertEquals(mapOf("javaFloor" to 21, "variants" to declared), guard.inputs.properties)
        assertEquals(setOf(report), guard.outputs.files.files)
        // With source files declared, Gradle would skip the task when there are none, and the module would pass.
        assertFalse(guard.inputs.hasSourceFiles)
    }
    //endregion

    private companion object {
        const val HELD = "Java 21 floor (class-file major 65, org.gradle.jvm.version 21)"
    }
}
