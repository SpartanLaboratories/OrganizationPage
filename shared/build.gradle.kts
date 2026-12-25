plugins {
    id("organizationpage.java-floor")
    alias(libs.plugins.dokka)
    alias(libs.plugins.kotlin.multiplatform)
    alias(libs.plugins.kotlin.serialization)
}

kotlin {
    jvm()
    js {
        // Browser for the web module to consume; tests run on Node so CI needs no browser.
        browser {
            testTask { enabled = false }
        }
        nodejs()
    }

    sourceSets {
        commonMain.dependencies {
            api(libs.kotlinx.serialization.json)
        }
        commonTest.dependencies {
            implementation(kotlin("test"))
        }
    }
}

// One task per test set, by package. They run the JVM side of the tests; `check` runs every test on the
// JVM and on Node.
fun registerLevelTest(name: String, level: String) = tasks.register<Test>(name) {
    val jvmTestCompilation = kotlin.jvm().compilations.getByName("test")
    description = "Runs the $level tests of the shared module on the JVM."
    group = "verification"
    testClassesDirs = jvmTestCompilation.output.classesDirs
    classpath = jvmTestCompilation.output.allOutputs + jvmTestCompilation.runtimeDependencyFiles
    filter { includeTestsMatching("com.spartanlaboratories.testing.$level.*") }
}

registerLevelTest("gatingTest", "gating")
registerLevelTest("componentTest", "component")
