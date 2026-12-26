package com.spartanlaboratories.server

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlaboratories.server.plugins.configureHttp
import com.spartanlaboratories.server.plugins.configureMonitoring
import com.spartanlaboratories.server.plugins.configureSerialization
import com.spartanlaboratories.server.routes.configureRouting
//endregion

//region 2. Intended Function
import io.ktor.server.application.Application
import io.ktor.server.netty.EngineMain
//endregion

fun main(args: Array<String>) = EngineMain.main(args)

fun Application.module() {
    configureMonitoring()
    configureSerialization()
    configureHttp()
    configureRouting()
}
