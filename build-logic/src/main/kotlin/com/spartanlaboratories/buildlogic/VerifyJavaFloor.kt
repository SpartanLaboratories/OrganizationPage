package com.spartanlaboratories.buildlogic

//region 2. Intended Function
import org.gradle.api.DefaultTask
import org.gradle.api.GradleException
import org.gradle.api.InvalidUserDataException
import org.gradle.api.file.ConfigurableFileCollection
import org.gradle.api.file.RegularFileProperty
import org.gradle.api.provider.ListProperty
import org.gradle.api.provider.Property
import org.gradle.api.tasks.CacheableTask
import org.gradle.api.tasks.Classpath
import org.gradle.api.tasks.Input
import org.gradle.api.tasks.OutputFile
import org.gradle.api.tasks.TaskAction
import org.gradle.api.tasks.VerificationException
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

/**
 * The task `verifyJavaFloor`: fails when the module is not at its Java floor.
 *
 * It reads what the build produced, not the compiler settings that should have produced it. It fails when a class of
 * [classes] or of [runtimeClasspath] is above the floor's class-file major version or is no class file at all, save one
 * under `META-INF/versions/N/` with N above the floor; when a variant of [variants] declares an
 * `org.gradle.jvm.version` other than the floor, or none; and when there is no class in [classes] or no variant to
 * check.
 *
 * It deletes [report] at the start of each run, so a failing run leaves none, and writes one line to it when it passes.
 * It runs on the thread Gradle executes the task on and keeps no state between runs.
 */
@CacheableTask
internal abstract class VerifyJavaFloor : DefaultTask() {
    /** The oldest Java release the module's compiled output runs on; 11 or later. */
    @get:Input
    abstract val javaFloor: Property<Int>

    /** The folders of the module's compiled JVM classes, its tests' included. One that does not exist is skipped. */
    @get:Classpath
    abstract val classes: ConfigurableFileCollection

    /** The module's resolved runtime classpath: the jars and folders it runs with. */
    @get:Classpath
    abstract val runtimeClasspath: ConfigurableFileCollection

    /** The variants of the module that another project compiles against or runs with. */
    @get:Input
    abstract val variants: ListProperty<LibraryVariant>

    /** The line written when the module holds to its floor. */
    @get:OutputFile
    abstract val report: RegularFileProperty

    /**
     * Runs the check and writes [report].
     *
     * @throws InvalidUserDataException when [javaFloor] is below 11.
     * @throws VerificationException when the module breaks its floor or has nothing to check. It lists the first twenty
     *   findings: the module's classes, then its runtime dependencies, then its variants.
     * @throws GradleException when an input cannot be read.
     */
    @TaskAction
    fun verify() {
        val reportFile = report.get().asFile
        reportFile.delete()
        val floor = javaFloor.get()
        if (floor < OLDEST_JAVA_FLOOR) {
            throw InvalidUserDataException(
                "$path: the Java floor is $floor, and the organization allows none below $OLDEST_JAVA_FLOOR",
            )
        }

        // A compilation with no Java source has no folder of Java classes.
        val own = scan(classes.filter(File::exists), floor)
        val dependencies = scan(runtimeClasspath, floor)
        val offered = JavaFloorScan.variants(variants.get(), floor)
        val findings = own.violations + dependencies.violations + offered.violations + listOfNotNull(
            "no class to check".takeIf { own.checked == 0 },
            "no variant to check".takeIf { offered.checked == 0 },
        )
        val major = JavaFloorScan.classFileMajor(floor)
        val held = "Java $floor floor (class-file major $major, org.gradle.jvm.version $floor)"
        if (findings.isNotEmpty()) {
            throw VerificationException("$path: the module breaks its $held:${listed(findings)}")
        }

        reportFile.parentFile.mkdirs()
        reportFile.writeText(
            "$held: ${own.checked} classes, ${dependencies.checked} runtime dependency classes, " +
                "${offered.checked} variants\n",
        )
    }

    private fun scan(roots: Iterable<File>, floor: Int): FloorScan = roots
        .map { root ->
            JavaFloorScan.classFiles(root, floor).getOrElse { throw GradleException("$path: cannot read $root", it) }
        }
        .fold(FloorScan.EMPTY, FloorScan::plus)

    // A floor broken by the build's own settings breaks for every class, so the list stops at twenty.
    private fun listed(findings: List<String>): String = findings.joinToString(
        separator = "",
        limit = MAX_LISTED,
        truncated = "\n  - and ${findings.size - MAX_LISTED} more",
    ) { "\n  - $it" }

    private companion object {
        /** The organization's lowest Java floor. */
        const val OLDEST_JAVA_FLOOR = 11

        /** How many findings a failure lists before it counts the rest. */
        const val MAX_LISTED = 20
    }
}
