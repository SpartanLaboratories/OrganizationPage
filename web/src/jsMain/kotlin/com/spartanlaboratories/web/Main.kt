package com.spartanlaboratories.web

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlaboratories.web.components.App
import com.spartanlaboratories.web.styles.AppStylesheet
//endregion

//region 2. Intended Function
import org.jetbrains.compose.web.css.Style
import org.jetbrains.compose.web.renderComposable
//endregion

fun main() {
    renderComposable(rootElementId = "root") {
        Style(AppStylesheet)
        App()
    }
}
