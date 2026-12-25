package com.spartanlaboratories.testing.support.buildlogic

//region 2. Intended Function
import org.gradle.api.Project
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import org.gradle.testfixtures.ProjectBuilder
//endregion

/**
 * A Gradle project that exists only in the test's JVM: plugins and tasks work on it, but no task runs on its own.
 *
 * It has no repository, so a test cannot resolve a dependency, and nothing is downloaded.
 *
 * @param directory a folder of the test's own. The project sits in it, and so does the Gradle user home it uses, so the
 *   machine's own is never read or written.
 * @param plugins the ids of plugins of the test's class path, applied in this order.
 * @return the project.
 */
internal fun inMemoryProject(directory: File, vararg plugins: String): Project = ProjectBuilder.builder()
    .withProjectDir(directory.resolve("project").apply(File::mkdirs))
    .withGradleUserHomeDir(directory.resolve("home"))
    .build()
    .also { project -> plugins.forEach(project.pluginManager::apply) }
