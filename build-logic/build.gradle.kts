// The build's own convention plugin and its tests. The root build includes this build (settings.gradle.kts); it is
// never published, and no module has it on a runtime classpath.
plugins {
    `kotlin-dsl`
}

dependencies {
    // compileOnly: each module applies the Kotlin plugin itself, so this build puts no second copy on its class path.
    compileOnly(libs.kotlin.gradle.plugin)

    testImplementation(libs.kotlin.gradle.plugin)
    testImplementation(platform(libs.junit.bom))
    testImplementation(libs.junit.jupiter)
    testImplementation(kotlin("test-junit5"))
    testRuntimeOnly(libs.junit.platform.launcher)
}

tasks.withType<Test>().configureEach { useJUnitPlatform() }

// One task per test set, by package; `test` runs every test.
fun registerSetTest(name: String, set: String) = tasks.register<Test>(name) {
    description = "Runs the $set tests of the build's convention plugin."
    group = "verification"
    testClassesDirs = sourceSets.test.get().output.classesDirs
    classpath = sourceSets.test.get().runtimeClasspath
    filter { includeTestsMatching("com.spartanlaboratories.testing.$set.*") }
}

registerSetTest("gatingTest", "gating")
registerSetTest("componentTest", "component")
registerSetTest("integrationTest", "integration")
registerSetTest("deterministicTest", "deterministic")
