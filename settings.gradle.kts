rootProject.name = "OrganizationPage"

pluginManagement {
    // build-logic: the build's own convention plugin and its tests; an included build, not a module
    includeBuild("build-logic")
    repositories {
        gradlePluginPortal()
        mavenCentral()
        google()
    }
}

dependencyResolutionManagement {
    repositories {
        mavenCentral()
        google()
    }
}

enableFeaturePreview("TYPESAFE_PROJECT_ACCESSORS")

// shared: models, API contract and site content used by both sides (Kotlin Multiplatform: JVM + JS)
include(":shared")
// server: Ktor backend that exposes the JSON API and serves the compiled web bundle
include(":server")
// web: Compose HTML (Kotlin/JS) frontend
include(":web")
// workflow-checks: tests of the GitHub Actions workflows; holds no site code
include(":workflow-checks")
// board-pages: makes the pages of the boards publish, with their scripts and styles; no part of the site's own build
include(":board-pages")
