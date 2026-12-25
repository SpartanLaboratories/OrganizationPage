package com.spartanlaboratories.buildlogic

//region 2. Intended Function
import org.gradle.api.Project
import org.gradle.api.attributes.Category
import org.gradle.api.attributes.Usage
import org.gradle.api.attributes.java.TargetJvmVersion
import org.gradle.api.plugins.JavaPluginExtension
import org.gradle.api.tasks.compile.JavaCompile
import org.gradle.jvm.toolchain.JavaLanguageVersion
import org.gradle.kotlin.dsl.configure
import org.gradle.kotlin.dsl.register
import org.gradle.kotlin.dsl.withType
import org.jetbrains.kotlin.gradle.dsl.JvmTarget
import org.jetbrains.kotlin.gradle.dsl.KotlinJvmProjectExtension
import org.jetbrains.kotlin.gradle.dsl.KotlinMultiplatformExtension
import org.jetbrains.kotlin.gradle.plugin.KotlinTarget
import org.jetbrains.kotlin.gradle.targets.jvm.KotlinJvmTarget
import org.jetbrains.kotlin.gradle.tasks.KotlinJvmCompile
//endregion

/**
 * Sets the two Java releases of a module and guards the floor.
 *
 * Every Java and Kotlin/JVM compilation of the module, its tests' included, runs on [javaToolchain], writes class files
 * of [javaFloor] and sees [javaFloor]'s Java API alone; the tests run on [javaToolchain] too. The module's JVM variants
 * declare [javaFloor] as `org.gradle.jvm.version`, and its `check` runs `verifyJavaFloor` ([VerifyJavaFloor]).
 *
 * It works on a Kotlin/JVM module and on a multiplatform one, called before or after the Kotlin plugin is applied, and
 * leaves a multiplatform module's other targets as they are.
 *
 * @param javaFloor the oldest Java release the module's compiled output runs on, such as 21; 11 or later, or
 *   `verifyJavaFloor` fails.
 * @param javaToolchain the JDK release that compiles and tests the module, such as 21. The Kotlin compiler refuses one
 *   below [javaFloor]. That JDK has to be installed: the build has no toolchain resolver, so Gradle downloads none.
 */
internal fun Project.configureJavaReleases(javaFloor: Int, javaToolchain: Int) {
    //region the releases
    // The Kotlin compilations and the tests follow the Java extension's toolchain.
    pluginManager.withPlugin("java-base") {
        extensions.configure<JavaPluginExtension> {
            toolchain.languageVersion.set(JavaLanguageVersion.of(javaToolchain))
        }
    }
    // Gradle also declares this release on a Kotlin/JVM module's variants, whether the module has Java source or not.
    tasks.withType<JavaCompile>().configureEach { options.release.set(javaFloor) }
    tasks.withType<KotlinJvmCompile>().configureEach {
        compilerOptions {
            jvmTarget.set(JvmTarget.fromTarget(javaFloor.toString()))
            // Limits the Java API to the floor's. The compiler refuses a release other than jvmTarget.
            freeCompilerArgs.add("-Xjdk-release=$javaFloor")
        }
    }
    //endregion

    //region the guard
    val verifyJavaFloor = tasks.register<VerifyJavaFloor>("verifyJavaFloor") {
        group = "verification"
        description = "Fails when a class or dependency is above the Java floor, or a JVM variant does not declare it."
        this.javaFloor.set(javaFloor)
        variants.set(provider { libraryVariants() })
        report.set(layout.buildDirectory.file("reports/java-floor/verifyJavaFloor.txt"))
    }
    // lifecycle-base registers `check`, and may be applied after this function is called.
    pluginManager.withPlugin("lifecycle-base") { tasks.named("check") { dependsOn(verifyJavaFloor) } }

    fun guard(target: KotlinTarget, runtimeClasspath: String) = verifyJavaFloor.configure {
        classes.from(provider { target.compilations.map { it.output.classesDirs } })
        this.runtimeClasspath.from(configurations.named(runtimeClasspath))
    }
    pluginManager.withPlugin("org.jetbrains.kotlin.jvm") {
        extensions.configure<KotlinJvmProjectExtension> { guard(target, "runtimeClasspath") }
    }
    pluginManager.withPlugin("org.jetbrains.kotlin.multiplatform") {
        extensions.configure<KotlinMultiplatformExtension> {
            targets.withType<KotlinJvmTarget>().configureEach {
                // The Kotlin plugin declares no release on a multiplatform module's JVM variants by itself.
                attributes.attribute(TargetJvmVersion.TARGET_JVM_VERSION_ATTRIBUTE, javaFloor)
                guard(this, "${name}RuntimeClasspath")
            }
        }
    }
    //endregion
}

// The variants another project compiles against or runs with. A sources or documentation variant holds no class file.
private fun Project.libraryVariants(): List<LibraryVariant> = configurations
    .filter { it.isCanBeConsumed }
    .filter { it.attributes.getAttribute(Usage.USAGE_ATTRIBUTE)?.name in setOf(Usage.JAVA_API, Usage.JAVA_RUNTIME) }
    .filter { it.attributes.getAttribute(Category.CATEGORY_ATTRIBUTE)?.name != Category.DOCUMENTATION }
    .map { LibraryVariant(it.name, it.attributes.getAttribute(TargetJvmVersion.TARGET_JVM_VERSION_ATTRIBUTE)) }
