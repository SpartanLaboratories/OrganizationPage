// board-pages: turns the listed repositories' boards and documents into the pages under /boards/
plugins {
    id("organizationpage.java-floor")
    alias(libs.plugins.kotlin.jvm)
    alias(libs.plugins.kotlin.serialization)
    application
}

application {
    mainClass.set("com.spartanlaboratories.boardpages.MainKt")
}

dependencies {
    implementation(libs.kotlinx.serialization.json)
    implementation(libs.kotlin.logging)
    implementation(libs.logback.classic)
    implementation(libs.commonmark)
    implementation(libs.commonmark.ext.gfm.tables)
    implementation(libs.commonmark.ext.autolink)
    implementation(libs.commonmark.ext.gfm.strikethrough)
    implementation(libs.commonmark.ext.task.list.items)
    implementation(libs.jsoup)

    testImplementation(platform(libs.junit.bom))
    testImplementation(libs.junit.jupiter)
    testImplementation(kotlin("test-junit5"))
    testRuntimeOnly(libs.junit.platform.launcher)
}

tasks.withType<Test>().configureEach { useJUnitPlatform() }

// One task per test set, by package; `test` runs every test.
fun registerSetTest(name: String, set: String) = tasks.register<Test>(name) {
    description = "Runs the $set tests of the page maker."
    group = "verification"
    testClassesDirs = sourceSets.test.get().output.classesDirs
    classpath = sourceSets.test.get().runtimeClasspath
    filter { includeTestsMatching("com.spartanlaboratories.testing.$set.*") }
}

registerSetTest("gatingTest", "gating")
registerSetTest("deterministicTest", "deterministic")
registerSetTest("componentTest", "component")
registerSetTest("integrationTest", "integration")
registerSetTest("nonfunctionalTest", "nonfunctional")
