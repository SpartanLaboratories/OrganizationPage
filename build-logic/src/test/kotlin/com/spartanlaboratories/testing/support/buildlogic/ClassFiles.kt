package com.spartanlaboratories.testing.support.buildlogic

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
import java.nio.ByteBuffer
import java.util.zip.ZipEntry
import java.util.zip.ZipOutputStream
//endregion

/**
 * The eight-byte header of a class file, which is all of it the Java-floor check reads.
 *
 * @param major the class-file major version, such as 65 for Java 21.
 * @param minor the minor version, such as 65535 for a class that uses preview features.
 * @return the magic number, [minor] and [major], big-endian.
 */
internal fun classHeader(major: Int, minor: Int = 0): ByteArray =
    ByteBuffer.allocate(8).putInt(0xCAFEBABE.toInt()).putShort(minor.toShort()).putShort(major.toShort()).array()

/**
 * Writes files into this folder, creating it and the folders of each path.
 *
 * @param files each file's path in the folder and its bytes.
 * @return this folder.
 */
internal fun File.withFiles(vararg files: Pair<String, ByteArray>): File = apply {
    files.forEach { (path, bytes) -> resolve(path).apply { parentFile.mkdirs() }.writeBytes(bytes) }
}

/**
 * Writes this file as a jar, creating its folder.
 *
 * @param entries each entry's path in the jar and its bytes.
 * @return this file.
 */
internal fun File.asJar(vararg entries: Pair<String, ByteArray>): File = apply {
    parentFile.mkdirs()
    ZipOutputStream(outputStream()).use { zip ->
        entries.forEach { (path, bytes) ->
            zip.putNextEntry(ZipEntry(path))
            zip.write(bytes)
        }
    }
}
