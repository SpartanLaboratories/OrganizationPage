// Tests of the GitHub Actions workflows. This module holds only tests: they need none of the
// site's build, and they are the deployment workflows' regression guard. The e2e tests start
// the page maker of board-pages, which is built first.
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
registerLevelTest("e2eTest", "e2e")

// The e2e tests start the page maker as a run does, so it is built first and is one of their inputs.
listOf("test", "e2eTest").forEach { name ->
    tasks.named<Test>(name) {
        dependsOn(":board-pages:installDist")
        inputs.dir(rootDir.resolve("board-pages/build/install/board-pages"))
            .withPathSensitivity(PathSensitivity.RELATIVE)
            .withPropertyName("pageMaker")
    }
}
