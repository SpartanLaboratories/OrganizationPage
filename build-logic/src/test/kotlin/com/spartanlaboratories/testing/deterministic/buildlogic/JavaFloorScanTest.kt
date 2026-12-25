package com.spartanlaboratories.testing.deterministic.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlaboratories.buildlogic.FloorScan
import com.spartanlaboratories.buildlogic.JavaFloorScan
import com.spartanlaboratories.buildlogic.LibraryVariant
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
//endregion

class JavaFloorScanTest {
    @Test
    fun aJavaReleaseHasItsClassFileMajorVersion() {
        assertEquals(listOf(55, 61, 65), listOf(11, 17, 21).map(JavaFloorScan::classFileMajor))
    }

    @Test
    fun aVariantMustDeclareTheFloorItself() {
        val variants = listOf(
            LibraryVariant("same", 21),
            LibraryVariant("older", 17),
            LibraryVariant("newer", 23),
            LibraryVariant("none", null),
        )

        assertEquals(
            FloorScan(
                4,
                listOf(
                    "variant 'older' declares org.gradle.jvm.version 17, not 21",
                    "variant 'newer' declares org.gradle.jvm.version 23, not 21",
                    "variant 'none' declares org.gradle.jvm.version nothing, not 21",
                ),
            ),
            JavaFloorScan.variants(variants, javaFloor = 21),
        )
    }

    @Test
    fun scansAddUp() {
        val one = FloorScan(1, listOf("a"))

        assertEquals(FloorScan(3, listOf("a", "b")), one + FloorScan(2, listOf("b")))
        assertEquals(one, one + FloorScan.EMPTY)
    }
}
