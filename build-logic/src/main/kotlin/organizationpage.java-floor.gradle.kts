//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlaboratories.buildlogic.configureJavaReleases
//endregion

// The Java releases of every module that builds for the JVM. A module takes them with one line in its plugins block:
// id("organizationpage.java-floor"). The two values are apart, so either can move without the other.
configureJavaReleases(
    // The Java floor: the oldest Java release the compiled output runs on. The organization allows none below 11.
    javaFloor = 21,
    // The JDK release that compiles and tests the modules, whatever JDK runs Gradle. Never below the floor.
    javaToolchain = 21,
)
