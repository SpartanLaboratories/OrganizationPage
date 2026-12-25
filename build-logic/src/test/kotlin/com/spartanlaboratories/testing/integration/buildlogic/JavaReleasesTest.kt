package com.spartanlaboratories.testing.integration.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlaboratories.buildlogic.LibraryVariant
import com.spartanlaboratories.buildlogic.VerifyJavaFloor
import com.spartanlaboratories.buildlogic.configureJavaReleases
import com.spartanlaboratories.testing.support.buildlogic.inMemoryProject
//endregion

//region 2. Intended Function
import org.gradle.api.Project
import org.gradle.api.attributes.java.TargetJvmVersion
import org.gradle.api.plugins.JavaPluginExtension
import org.gradle.api.provider.Provider
import org.gradle.api.tasks.compile.JavaCompile
import org.jetbrains.kotlin.gradle.dsl.JvmTarget
import org.jetbrains.kotlin.gradle.dsl.KotlinMultiplatformExtension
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
import kotlin.test.assertNull
import kotlin.test.assertTrue
import org.junit.jupiter.api.io.TempDir
//endregion

/**
 * What the build sets on the real Kotlin plugins, with a floor of 17 under a toolchain of 21: the two values are equal
 * in this build, so only a test that sets them apart shows that each goes where it belongs.
 */
class JavaReleasesTest {
    @TempDir lateinit var directory: File

    private fun kotlinJvm(): Project = inMemoryProject(directory, "org.jetbrains.kotlin.jvm").withReleasesApart()

    private fun multiplatform(): Project =
        inMemoryProject(directory, "org.jetbrains.kotlin.multiplatform").withReleasesApart().also {
            val kotlin = it.extensions.getByType(KotlinMultiplatformExtension::class.java)
            kotlin.jvm()
            kotlin.js { nodejs() }
        }

    private fun Project.withReleasesApart(): Project =
        also { it.configureJavaReleases(javaFloor = 17, javaToolchain = 21) }

    // Looking a task up this way evaluates the project first.
    private fun Project.guard(): VerifyJavaFloor = getTasksByName("verifyJavaFloor", false).single() as VerifyJavaFloor

    private fun assertCompilesToTheFloor(project: Project, compilations: Set<String>) {
        val kotlin = project.tasks.withType(KotlinJvmCompile::class.java)
        assertEquals(compilations, kotlin.names)
        kotlin.forEach {
            assertEquals(JvmTarget.JVM_17, it.compilerOptions.jvmTarget.get(), it.name)
            assertContains(it.compilerOptions.freeCompilerArgs.get(), "-Xjdk-release=17", it.name)
        }
        val java = project.tasks.withType(JavaCompile::class.java)
        assertTrue(java.isNotEmpty())
        java.forEach { assertEquals(17, it.options.release.get(), it.name) }
        val toolchain = project.extensions.getByType(JavaPluginExtension::class.java).toolchain
        assertEquals(21, toolchain.languageVersion.get().asInt())
    }

    private fun assertGuards(
        project: Project,
        runtimeClasspath: String,
        classFolders: Set<String>,
        variants: Set<String>,
    ) {
        val guard = project.guard()
        assertEquals(17, guard.javaFloor.get())
        assertEquals(
            classFolders,
            guard.classes.files.map { it.relativeTo(project.projectDir).invariantSeparatorsPath }.toSet(),
        )
        // The configuration itself, not its files: resolving it would need a repository.
        assertEquals(
            listOf<Any?>(project.configurations.getByName(runtimeClasspath)),
            guard.runtimeClasspath.from.map { (it as Provider<*>).get() },
        )
        assertEquals(variants.map { LibraryVariant(it, 17) }.toSet(), guard.variants.get().toSet())
        val check = project.tasks.getByName("check")
        assertContains(check.taskDependencies.getDependencies(check), guard)
    }

    @Test
    fun aKotlinJvmModuleCompilesToTheFloorOnTheToolchain() {
        assertCompilesToTheFloor(kotlinJvm(), setOf("compileKotlin", "compileTestKotlin"))
    }

    @Test
    fun aKotlinJvmModuleIsGuarded() {
        assertGuards(
            kotlinJvm(),
            runtimeClasspath = "runtimeClasspath",
            classFolders = setOf(
                "build/classes/kotlin/main",
                "build/classes/java/main",
                "build/classes/kotlin/test",
                "build/classes/java/test",
            ),
            variants = setOf("apiElements", "runtimeElements"),
        )
    }

    @Test
    fun aMultiplatformModuleCompilesItsJvmSideToTheFloorOnTheToolchain() {
        assertCompilesToTheFloor(multiplatform(), setOf("compileKotlinJvm", "compileTestKotlinJvm"))
    }

    @Test
    fun aMultiplatformModuleIsGuardedOnItsJvmSide() {
        val project = multiplatform()

        assertGuards(
            project,
            runtimeClasspath = "jvmRuntimeClasspath",
            classFolders = setOf(
                "build/classes/kotlin/jvm/main",
                "build/classes/java/jvmMain",
                "build/classes/kotlin/jvm/test",
                "build/classes/java/jvmTest",
            ),
            variants = setOf("jvmApiElements", "jvmRuntimeElements"),
        )
        val javaScript = project.configurations.getByName("jsRuntimeElements").attributes
        assertNull(javaScript.getAttribute(TargetJvmVersion.TARGET_JVM_VERSION_ATTRIBUTE))
    }

    @Test
    fun theConventionPluginGuardsAModuleWhicheverPluginComesFirst() {
        listOf(
            listOf("organizationpage.java-floor", "org.jetbrains.kotlin.jvm"),
            listOf("org.jetbrains.kotlin.jvm", "organizationpage.java-floor"),
        ).forEachIndexed { index, plugins ->
            val project = inMemoryProject(directory.resolve("$index"), *plugins.toTypedArray())
            val guard = project.guard()

            assertEquals(4, guard.classes.files.size, plugins.first())
            val java = project.tasks.withType(JavaCompile::class.java).first()
            assertEquals(guard.javaFloor.get(), java.options.release.get(), plugins.first())
        }
    }
}
