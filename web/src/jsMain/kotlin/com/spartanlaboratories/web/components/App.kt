package com.spartanlaboratories.web.components

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlaboratories.web.data.OrganizationRepository
//endregion

//region 2. Intended Function
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import org.jetbrains.compose.web.dom.Main
//endregion

@Composable
fun App() {
    var organization by remember { mutableStateOf(OrganizationRepository.bundled) }

    LaunchedEffect(Unit) {
        OrganizationRepository.refresh()?.let { organization = it }
    }

    SiteHeader(organization.name)
    Main {
        Hero(organization)
        About(organization)
        FocusAreas(organization.focusAreas)
        Projects(organization.projects)
        if (organization.subsidiaries.isNotEmpty()) {
            Subsidiaries(organization.subsidiaries)
        }
        ContactSection(organization.contact)
    }
    SiteFooter(organization.name)
}
