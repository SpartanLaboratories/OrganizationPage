package com.spartanlaboratories.shared.model

//region 3. Utility / Catch-all
// 3.2 Kotlin
// 3.2.2 Kotlinx extensions
import kotlinx.serialization.Serializable
//endregion

@Serializable
data class Health(
    val status: String,
    val version: String,
)
