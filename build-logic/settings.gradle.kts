dependencyResolutionManagement {
    repositories {
        mavenCentral()
    }
    // The root build's catalog, so the Kotlin version is written once.
    versionCatalogs {
        create("libs") { from(files("../gradle/libs.versions.toml")) }
    }
}

rootProject.name = "build-logic"
