package com.spartanlaboratories.shared.api

//region 3. Utility / Catch-all
// 3.2 Kotlin
// 3.2.2 Kotlinx extensions
import kotlinx.serialization.json.Json
//endregion

/** JSON configuration used on both sides of the wire. */
val ApiJson: Json = Json {
    ignoreUnknownKeys = true
    encodeDefaults = true
    explicitNulls = false
}
