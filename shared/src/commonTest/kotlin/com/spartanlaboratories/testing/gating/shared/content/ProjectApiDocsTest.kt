package com.spartanlaboratories.testing.gating.shared.content

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlaboratories.shared.content.OrganizationContent
import com.spartanlaboratories.shared.model.Project
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertNull
//endregion

/**
 * Gating: the project cards carry the addresses of the API references the projects publish, and the
 * MyGameTools card that of its repository.
 */
class ProjectApiDocsTest {
    private fun project(name: String): Project =
        OrganizationContent.organization.projects.single { it.name == name }

    @Test
    fun webToolsLinksItsReference() {
        assertEquals("https://spartanlaboratories.github.io/WebTools/api/", project("WebTools").apiDocsUrl)
    }

    @Test
    fun myGameToolsLinksItsRepositoryAndItsReference() {
        val myGameTools = project("MyGameTools")
        assertEquals("https://github.com/SpartanLabsGaming/MyGameTools", myGameTools.url)
        assertEquals("https://spartanlabsgaming.github.io/MyGameTools/api/", myGameTools.apiDocsUrl)
    }

    @Test
    fun organizationPageHasNoReferenceLink() {
        assertNull(project("OrganizationPage").apiDocsUrl)
    }
}
