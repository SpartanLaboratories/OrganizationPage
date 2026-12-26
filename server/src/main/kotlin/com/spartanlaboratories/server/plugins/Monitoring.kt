package com.spartanlaboratories.server.plugins

//region 2. Intended Function
import io.ktor.server.application.Application
import io.ktor.server.application.install
import io.ktor.server.request.path
//endregion

//region 4. Programming Infrastructure and Support
// 4.1 Logging
import io.ktor.server.plugins.calllogging.CallLogging
import org.slf4j.event.Level
//endregion

fun Application.configureMonitoring() {
    install(CallLogging) {
        level = Level.INFO
        filter { call -> call.request.path().startsWith("/api") }
    }
}
