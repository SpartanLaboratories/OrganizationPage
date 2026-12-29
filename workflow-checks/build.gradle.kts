// Tests of the GitHub Actions workflows. This module holds only tests: they need none of the
// site's build, and they are the deployment workflows' regression guard.
plugins {
    id("organizationpage.java-floor")
    alias(libs.plugins.kotlin.jvm)
}

dependencies {
    testImplementation(kotlin("test"))
}

// The tests read the workflows, actions and scripts from the repository, so these are test inputs: without
// this, Gradle would treat a changed one as up to date and skip the tests.
tasks.withType<Test>().configureEach {
    inputs.dir(rootDir.resolve(".github/workflows"))
        .withPathSensitivity(PathSensitivity.RELATIVE)
        .withPropertyName("workflows")
    inputs.dir(rootDir.resolve(".github/actions"))
        .withPathSensitivity(PathSensitivity.RELATIVE)
        .withPropertyName("actions")
    inputs.dir(rootDir.resolve(".github/scripts"))
        .withPathSensitivity(PathSensitivity.RELATIVE)
        .withPropertyName("scripts")
}

// One task per test level, by package; `test` runs them all.
fun registerLevelTest(name: String, level: String) = tasks.register<Test>(name) {
    description = "Runs the $level tests of the workflows."
    group = "verification"
    testClassesDirs = sourceSets.test.get().output.classesDirs
    classpath = sourceSets.test.get().runtimeClasspath
    filter { includeTestsMatching("com.spartanlaboratories.testing.$level.*") }
}

registerLevelTest("gatingTest", "gating")
registerLevelTest("integrationTest", "integration")
