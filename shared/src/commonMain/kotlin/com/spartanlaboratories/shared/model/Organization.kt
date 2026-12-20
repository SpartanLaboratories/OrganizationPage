package com.spartanlaboratories.shared.model

import kotlinx.serialization.Serializable

/**
 * Everything the public site needs to render the organization page.
 *
 * The server exposes this as JSON and the web client renders it, so both sides
 * agree on the shape at compile time.
 */
@Serializable
data class Organization(
    val name: String,
    val tagline: String,
    val summary: String,
    val mission: String,
    val focusAreas: List<FocusArea>,
    val projects: List<Project>,
    val subsidiaries: List<Subsidiary> = emptyList(),
    val contact: Contact,
)

@Serializable
data class FocusArea(
    val title: String,
    val description: String,
)

/**
 * A project of the organization or of one of its companies, shown as a card in the Projects section.
 *
 * Serialized with [com.spartanlaboratories.shared.api.ApiJson]: a property that is null is left out of
 * the JSON, and a key that is missing takes the property's default.
 *
 * @property name the project's name, the title of its card.
 * @property description what the project is, in a sentence or two.
 * @property tags short keywords shown under the description; empty for none.
 * @property url absolute HTTPS address of the project's repository or home page, or null for none.
 * @property apiDocsUrl absolute HTTPS address of the project's published API reference, or null when it
 * publishes none or the site links to it elsewhere.
 * @property status where the project stands.
 */
@Serializable
data class Project(
    val name: String,
    val description: String,
    val tags: List<String> = emptyList(),
    val url: String? = null,
    val apiDocsUrl: String? = null,
    val status: ProjectStatus = ProjectStatus.Active,
)

@Serializable
enum class ProjectStatus(val label: String) {
    Active("Active"),
    InDevelopment("In development"),
    Archived("Archived"),
}

/** A company owned by the organization, with its own presence. */
@Serializable
data class Subsidiary(
    val name: String,
    val description: String,
    val url: String,
)

@Serializable
data class Contact(
    val email: String? = null,
    val people: List<Person> = emptyList(),
    val links: List<Link> = emptyList(),
)

/** Someone visitors can reach directly, shown in the contact section. */
@Serializable
data class Person(
    val name: String,
    val role: String,
    val email: String? = null,
)

@Serializable
data class Link(
    val label: String,
    val url: String,
)
