package com.spartanlaboratories.testing.component.shared.model

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlaboratories.shared.api.ApiJson
import com.spartanlaboratories.shared.model.Project
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import kotlin.test.assertNull
import kotlin.test.assertTrue
//endregion

/** Component: how a [Project] and its optional API reference address are written to and read from JSON. */
class ProjectTest {
    @Test
    fun aProjectWithoutAnAddressLeavesTheKeyOutOfItsJson() {
        val json = ApiJson.encodeToString(Project.serializer(), Project(name = "Example", description = "An example"))
        assertFalse(json.contains("apiDocsUrl"), "Unexpected key in $json")
    }

    @Test
    fun jsonWithoutTheKeyDecodesToNoAddress() {
        //language=JSON
        val json = """{"name":"Example","description":"An example"}"""
        assertNull(ApiJson.decodeFromString(Project.serializer(), json).apiDocsUrl)
    }

    @Test
    fun anAddressRoundTripsUnderItsKey() {
        val project = Project(
            name = "Example",
            description = "An example",
            apiDocsUrl = "https://example.org/api/",
        )
        val json = ApiJson.encodeToString(Project.serializer(), project)
        //language=JSON prefix={ suffix=}
        assertTrue(json.contains("\"apiDocsUrl\":\"https://example.org/api/\""), "Address missing from $json")
        assertEquals(project, ApiJson.decodeFromString(Project.serializer(), json))
    }
}
