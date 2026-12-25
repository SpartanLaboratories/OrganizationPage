package com.spartanlaboratories.testing.gating.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlaboratories.buildlogic.LibraryVariant
import com.spartanlaboratories.buildlogic.VerifyJavaFloor
import com.spartanlaboratories.testing.support.buildlogic.classHeader
import com.spartanlaboratories.testing.support.buildlogic.inMemoryProject
import com.spartanlaboratories.testing.support.buildlogic.withFiles
//endregion

//region 2. Intended Function
import org.gradle.api.tasks.VerificationException
import org.jetbrains.kotlin.gradle.tasks.KotlinJvmCompile
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertContains
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertTrue
import org.junit.jupiter.api.io.TempDir
//endregion

/**
 * What the shared build exists for: one line puts a module under the guard, which passes a module at its floor and
 * fails one above it. Every module is compiled at the floor, so the build itself never shows the failing one.
 */
class JavaFloorGuardTest {
    @TempDir lateinit var directory: File

    private fun guard(major: Int): VerifyJavaFloor =
        inMemoryProject(directory).tasks.register("verifyJavaFloor", VerifyJavaFloor::class.java).get().apply {
            javaFloor.set(21)
            classes.from(directory.resolve("classes").withFiles("A.class" to classHeader(major)))
            variants.set(listOf(LibraryVariant("apiElements", 21)))
            report.set(directory.resolve("report.txt"))
        }

    // As Gradle runs the task: a task without an action is up to date and checks nothing.
    private fun VerifyJavaFloor.runActions() = actions.toList().forEach { it.execute(this) }

    @Test
    fun aModuleThatTakesThePluginIsCompiledToItsFloorAndGuarded() {
        val project = inMemoryProject(directory, "organizationpage.java-floor", "org.jetbrains.kotlin.jvm")
        val guard = project.tasks.withType(VerifyJavaFloor::class.java).single()
        val targets = project.tasks.withType(KotlinJvmCompile::class.java).map { it.compilerOptions.jvmTarget.get() }
        val check = project.tasks.getByName("check")

        assertEquals(setOf(guard.javaFloor.get().toString()), targets.map { it.target }.toSet())
        assertContains(check.taskDependencies.getDependencies(check), guard)
    }

    @Test
    fun aModuleAtItsFloorPasses() {
        guard(major = 65).runActions()

        assertTrue(directory.resolve("report.txt").exists())
    }

    @Test
    fun aModuleAboveItsFloorFails() {
        assertFailsWith<VerificationException> { guard(major = 66).runActions() }
    }
}
