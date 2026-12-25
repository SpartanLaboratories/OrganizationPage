package com.spartanlaboratories.buildlogic

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
import java.io.FileNotFoundException
import java.io.InputStream
import java.io.Serializable
import java.nio.ByteBuffer
import java.util.zip.ZipFile
//endregion

/**
 * A variant of a module that another project compiles against or runs with, as the Java-floor check reads it.
 * Immutable and serializable, as the input of a task has to be.
 *
 * @property name the variant's name, such as `apiElements`.
 * @property javaRelease the Java release it declares as `org.gradle.jvm.version`, or `null` when it declares none.
 */
internal data class LibraryVariant(val name: String, val javaRelease: Int?) : Serializable

/**
 * What a scan looked at and what it found. Immutable: [plus] returns a new scan.
 *
 * @property checked how many classes or variants the scan examined.
 * @property violations one line for each that breaks the floor or is no class file; empty when there is none.
 */
internal data class FloorScan(val checked: Int, val violations: List<String>) {
    /**
     * This scan and another together.
     *
     * @param other the other scan.
     * @return a new scan with both counts added, and this scan's violations followed by [other]'s.
     */
    operator fun plus(other: FloorScan): FloorScan = FloorScan(checked + other.checked, violations + other.violations)

    companion object {
        /** A scan that examined nothing and found nothing. */
        val EMPTY: FloorScan = FloorScan(0, emptyList())
    }
}

/**
 * The scans of the Java-floor check. They touch no Gradle type, run on the caller's thread and keep no state between
 * calls.
 */
internal object JavaFloorScan {
    /** The four bytes every class file starts with. */
    private const val CLASS_MAGIC = 0xCAFEBABE.toInt()
    private const val HEADER_BYTES = 8

    /** A class file's major version is the Java release it was compiled for plus this. */
    private const val MAJOR_OFFSET = 44

    /** The path of a class a multi-release jar keeps for one Java release and later ones; the group is that release. */
    private val VERSIONED = Regex(
        //language=RegExp
        """META-INF/versions/(\d+)/.*"""
    )

    /**
     * The class-file major version of a Java release.
     *
     * @param javaRelease the Java release, such as 21.
     * @return its class-file major version, such as 65.
     */
    fun classFileMajor(javaRelease: Int): Int = javaRelease + MAJOR_OFFSET

    /**
     * Checks the class-file version of every class of a jar or a folder. A class under `META-INF/versions/N/` is left
     * out when N is above [javaFloor], because a runtime of the floor's release never loads it. In a folder there whose
     * name is no number, or one too large for an Int, it is checked.
     *
     * It reads the first eight bytes of each class, big-endian: the magic number `0xCAFEBABE` in four, then the minor
     * and the major version in two each. The minor version is ignored. A jar's classes are read in the order of its
     * entries, a folder's in no set order, and the violations keep that order.
     *
     * @param root a jar, or a folder of class files.
     * @param javaFloor the Java release no class may be above.
     * @return the scan, with a violation for each class that is above [javaFloor], has fewer than eight bytes or starts
     *   with another magic number; or a failure when [root] does not exist or cannot be read.
     */
    fun classFiles(root: File, javaFloor: Int): Result<FloorScan> = runCatching {
        val headers = when {
            root.isDirectory -> folderHeaders(root, javaFloor)
            root.isFile -> jarHeaders(root, javaFloor)
            else -> throw FileNotFoundException("$root does not exist")
        }
        FloorScan(
            checked = headers.size,
            violations = headers.mapNotNull { (path, header) -> violation("${root.name}!$path", header, javaFloor) },
        )
    }

    /**
     * Checks the Java release each variant declares.
     *
     * @param variants the module's JVM library variants.
     * @param javaFloor the Java release each variant must declare.
     * @return the scan, with a violation for each variant that declares another release or none.
     */
    fun variants(variants: List<LibraryVariant>, javaFloor: Int): FloorScan = FloorScan(
        checked = variants.size,
        violations = variants.filter { it.javaRelease != javaFloor }.map {
            "variant '${it.name}' declares org.gradle.jvm.version ${it.javaRelease ?: "nothing"}, not $javaFloor"
        },
    )

    //region reading class files
    private fun isCheckedClass(path: String, javaFloor: Int): Boolean {
        val release = VERSIONED.matchEntire(path)?.groupValues?.get(1)?.toIntOrNull()
        // Null when the class is not versioned, or when its folder's name is no number or too large for an Int: that
        // names no release that could leave the class out, so it is checked.
        return path.endsWith(".class") && (release == null || release <= javaFloor)
    }

    private fun folderHeaders(folder: File, javaFloor: Int): List<Pair<String, ByteArray>> = folder.walkTopDown()
        .filter { it.isFile }
        // VERSIONED matches forward slashes, which a jar's entries have and a Windows path has not.
        .map { it.relativeTo(folder).invariantSeparatorsPath to it }
        .filter { (path, _) -> isCheckedClass(path, javaFloor) }
        .map { (path, file) -> path to file.inputStream().use(::header) }
        .toList()

    private fun jarHeaders(jar: File, javaFloor: Int): List<Pair<String, ByteArray>> = ZipFile(jar).use { zip ->
        zip.entries().asSequence()
            .filter { isCheckedClass(it.name, javaFloor) }
            .map { entry -> entry.name to zip.getInputStream(entry).use(::header) }
            .toList()
    }

    private fun header(classFile: InputStream): ByteArray = classFile.readNBytes(HEADER_BYTES)

    private fun violation(location: String, header: ByteArray, javaFloor: Int): String? {
        // A ByteBuffer reads big-endian unless it is told otherwise.
        val fields = ByteBuffer.wrap(header)
        if (header.size < HEADER_BYTES || fields.getInt() != CLASS_MAGIC) return "$location: not a class file"
        // This int is the minor and the major version together, and the mask keeps the major. The minor is not checked:
        // a class with preview features carries 0xFFFF there.
        val major = fields.getInt() and 0xFFFF
        val highest = classFileMajor(javaFloor)
        return if (major <= highest) null
        else "$location: class-file major $major (Java ${major - MAJOR_OFFSET}), above $highest (Java $javaFloor)"
    }
    //endregion
}
