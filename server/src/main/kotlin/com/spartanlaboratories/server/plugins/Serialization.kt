package com.spartanlaboratories.server.plugins

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlaboratories.shared.api.ApiJson
//endregion

//region 2. Intended Function
import io.ktor.serialization.kotlinx.json.json
import io.ktor.server.application.Application
import io.ktor.server.application.install
import io.ktor.server.plugins.contentnegotiation.ContentNegotiation
//endregion

fun Application.configureSerialization() {
    install(ContentNegotiation) {
        json(ApiJson)
    }
}
