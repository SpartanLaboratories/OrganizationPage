/* plan.js: plan.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit plan.json and re-embed. */
window.dashboardLive&&window.dashboardLive("plan",
{
  "schema": "plan-board/1",
  "repo": "SpartanLaboratories/OrganizationPage",
  "issue": 33,
  "slug": "33-java-floor",
  "folder": "docs/plans/33-java-floor",
  "kind": "issue",
  "title": "Java floor",
  "issueTitle": "Set a Java floor apart from the toolchain",
  "function": "The organization's build policy has every repository that builds for the JVM set a Java floor, the oldest Java release its compiled output runs on, apart from the toolchain that runs the build, and no lower than 11. The three modules that compile for the JVM, `shared`, `server` and `workflow-checks`, set a toolchain of 21 and nothing else, so 21 is their floor by default and not by choice. This work chooses the floor, compiles the three modules to it from one place, publishes it as the `TargetJvmVersion` attribute and has `check` guard it. `web` compiles to JavaScript and has no Java floor.",
  "status": "planned",
  "sized": "2026-12-25T02:51:48Z",
  "parent": null,
  "fixOf": null,
  "branch": null,
  "baseline": {
    "ref": "main",
    "sha": "bbdd5d56b222302804ef9e45d9fcbbddac8df84f",
    "date": "2026-12-24"
  },
  "asBuilt": null,
  "systems": [
    {
      "slug": "shared",
      "name": "shared",
      "slot": 1,
      "top": "shared",
      "status": "built",
      "board": null
    },
    {
      "slug": "server",
      "name": "server",
      "slot": 2,
      "top": "server",
      "status": "built",
      "board": null
    },
    {
      "slug": "deployment",
      "name": "deployment",
      "slot": 4,
      "top": "deployment",
      "status": "built",
      "board": null
    }
  ],
  "wip": {
    "step": "halted",
    "since": "2026-12-25T03:08:23Z",
    "updated": "2026-12-25T03:08:23Z",
    "detail": "Waiting on you: the answers to three questions about the design",
    "steps": [
      "sizing",
      "interview",
      "research",
      "plan",
      "branch",
      "implementation",
      "qa",
      "remediation",
      "document",
      "landing",
      "merge",
      "landed"
    ],
    "current": [],
    "questions": [],
    "research": null,
    "interview": [
      {
        "text": "Which Java release should be the floor?",
        "options": [
          "11, the organization's minimum",
          "17",
          "21"
        ],
        "answer": null,
        "asked": "2026-12-25T03:08:23Z"
      },
      {
        "text": "Where should the one place the three modules share live?",
        "options": [
          "An included build, build-logic/, with one convention plugin the three modules apply",
          "The root build.gradle.kts, as a second hook beside Dokka's"
        ],
        "answer": null,
        "asked": "2026-12-25T03:08:23Z"
      },
      {
        "text": "Should the toolchain's release, 21, move into that same place?",
        "options": [
          "Yes: the toolchain and the floor sit side by side as two separate values",
          "No: the three module lines stay, and only the floor is shared"
        ],
        "answer": null,
        "asked": "2026-12-25T03:08:23Z"
      }
    ],
    "plan": null,
    "stages": [],
    "remediation": null,
    "open": [],
    "event": {
      "name": "halted",
      "at": "2026-12-25T03:08:23Z"
    },
    "history": {
      "sizing": [
        {
          "since": null,
          "ended": "2026-12-25T02:51:48Z",
          "endedBy": "sized",
          "to": "interview"
        }
      ],
      "interview": [
        {
          "since": "2026-12-25T02:51:48Z",
          "ended": "2026-12-25T03:08:23Z",
          "endedBy": "halted",
          "to": "interview",
          "event": {
            "name": "sized",
            "at": "2026-12-25T02:51:48Z"
          },
          "detail": "Sized; the interview starts.",
          "interview": [
            {
              "text": "Which Java release should be the floor?",
              "options": [
                "11, the organization's minimum",
                "17",
                "21"
              ],
              "answer": null,
              "asked": "2026-12-25T03:08:23Z"
            },
            {
              "text": "Where should the one place the three modules share live?",
              "options": [
                "An included build, build-logic/, with one convention plugin the three modules apply",
                "The root build.gradle.kts, as a second hook beside Dokka's"
              ],
              "answer": null,
              "asked": "2026-12-25T03:08:23Z"
            },
            {
              "text": "Should the toolchain's release, 21, move into that same place?",
              "options": [
                "Yes: the toolchain and the floor sit side by side as two separate values",
                "No: the three module lines stay, and only the floor is shared"
              ],
              "answer": null,
              "asked": "2026-12-25T03:08:23Z"
            }
          ],
          "held": true
        }
      ]
    },
    "next": null,
    "qa": [],
    "qaMax": 3,
    "waitingOn": "the answers to three questions about the design",
    "resume": "interview",
    "blockers": {
      "waitsOn": [],
      "blocks": []
    },
    "landing": null,
    "waits": [
      {
        "step": "interview",
        "since": "2026-12-25T03:08:23Z",
        "ended": null,
        "by": "halted"
      }
    ]
  },
  "milestones": [],
  "trail": [
    {
      "date": "2026-12-25",
      "column": "gap",
      "label": "Sized; the interview starts"
    },
    {
      "date": "2026-12-25",
      "column": "gap",
      "label": "Halted at the interview: waiting on you (the answers to three questions about the design)"
    }
  ],
  "rows": [
    {
      "id": "floor-in-one-place",
      "group": "Code",
      "system": "shared",
      "name": "The floor, in one place",
      "where": "the root build, `build.gradle.kts`",
      "gap": {
        "kind": "missing",
        "summary": "The repository states no Java floor. The only Java release in its Gradle build is the toolchain's 21, written out in three module build files, and there is no place the three share for a value like this: the build has no convention plugin.",
        "evidence": [
          "`shared/build.gradle.kts:8`, `server/build.gradle.kts:10`, `workflow-checks/build.gradle.kts:8` — `jvmToolchain(21)`, three times, the only Java release any Gradle file names",
          "`build.gradle.kts:28` — \"The build has no convention plugin, so the hook lives here\", of the Dokka configuration the root build applies to every module",
          "[The Java floor: a floor apart from the toolchain](https://github.com/SpartanLaboratories/.github/blob/main/policy/build/jvm/java-floor.md#a-floor-apart-from-the-toolchain) — the policy the build does not meet"
        ]
      },
      "asBuilt": {
        "state": "pending"
      }
    },
    {
      "id": "shared-jvm-target",
      "group": "Code",
      "system": "shared",
      "name": "What `shared` compiles to on the JVM",
      "where": "`shared/build.gradle.kts`, the `jvm()` target",
      "gap": {
        "kind": "debt",
        "summary": "The JVM side of `shared` runs on Java 21 or later only because the build runs on 21. The toolchain sets both the class-file version and the JDK whose API the code compiles against, and nothing sets either on its own.",
        "evidence": [
          "`shared/build.gradle.kts:7-10` — `jvmToolchain(21)` and a bare `jvm()`: no `jvmTarget`, no `-Xjdk-release`",
          "the module's compiled JVM classes, `ApiRoutes.class` among them, carry class-file version 65, which is Java 21's"
        ]
      },
      "asBuilt": {
        "state": "pending"
      }
    },
    {
      "id": "server-jvm-target",
      "group": "Code",
      "system": "server",
      "name": "What `server` compiles to",
      "where": "`server/build.gradle.kts`",
      "gap": {
        "kind": "debt",
        "summary": "The server jar needs Java 21 or later without anyone having decided it. It is the one JVM artifact the repository packages, and the Java release its host must have follows from the toolchain: raising the toolchain would raise it too, unannounced.",
        "evidence": [
          "`server/build.gradle.kts:9-11` — `jvmToolchain(21)` alone: no `jvmTarget`, no `-Xjdk-release`",
          "the module's compiled classes, `ApplicationKt.class` among them, carry class-file version 65, which is Java 21's",
          "`Dockerfile:3` and `Dockerfile:8` — the image builds on a Java 21 JDK and runs the jar on a Java 21 JRE"
        ]
      },
      "asBuilt": {
        "state": "pending"
      }
    },
    {
      "id": "workflow-checks-jvm-target",
      "group": "Code",
      "system": "deployment",
      "name": "What `workflow-checks` compiles to",
      "where": "`workflow-checks/build.gradle.kts`",
      "gap": {
        "kind": "debt",
        "summary": "The workflow tests take their Java release from the toolchain too. The module holds only tests and ships nothing, so no consumer meets its floor, but it builds for the JVM and sets none.",
        "evidence": [
          "`workflow-checks/build.gradle.kts:7-9` — `jvmToolchain(21)` alone: no `jvmTarget`, no `-Xjdk-release`",
          "`workflow-checks/build.gradle.kts:1-2` — the module \"holds only tests\"",
          "the module's compiled test classes carry class-file version 65, which is Java 21's"
        ]
      },
      "asBuilt": {
        "state": "pending"
      }
    },
    {
      "id": "published-floor",
      "group": "Code",
      "system": "shared",
      "name": "The floor a consumer reads",
      "where": "the `TargetJvmVersion` attribute of the modules' JVM variants",
      "gap": {
        "kind": "missing",
        "summary": "No module declares the Java release its output needs. Gradle matches a JVM consumer to a library by the `TargetJvmVersion` attribute, and no build file sets it. The one such match inside the repository is `server` taking `shared`.",
        "evidence": [
          "no Gradle file in the repository names `TargetJvmVersion`",
          "`server/build.gradle.kts:24` — `implementation(projects.shared)`, the dependency the attribute is matched on",
          "[The Java floor: the worked example](https://github.com/SpartanLaboratories/.github/blob/main/policy/build/jvm/java-floor.md#the-worked-example) — WebTools publishes its floor as this attribute"
        ]
      },
      "asBuilt": {
        "state": "pending"
      }
    },
    {
      "id": "floor-check",
      "group": "Code",
      "system": "server",
      "name": "The guard on the floor",
      "where": "`check`, in the three JVM modules",
      "gap": {
        "kind": "risk",
        "summary": "Nothing would notice compiled output that needs a newer Java than intended. `check` runs the tests on the toolchain's Java 21, where any class file up to version 65 loads, and no task reads the class files' version.",
        "evidence": [
          "no Gradle file in the repository registers a task that reads class files, and none adds one to `check`",
          "`.github/workflows/ci.yml:28` and `.github/workflows/ci.yml:56` — CI sets up Java 21 and no other release",
          "[The Java floor: the worked example](https://github.com/SpartanLaboratories/.github/blob/main/policy/build/jvm/java-floor.md#the-worked-example) — WebTools guards its floor with a `verifyJavaFloor` task in `check`"
        ]
      },
      "asBuilt": {
        "state": "pending"
      }
    },
    {
      "id": "stated-java-release",
      "group": "Documents",
      "system": "server",
      "name": "The Java release the documents state",
      "where": "`README.md`, Requirements and Hosting on Spaceship",
      "gap": {
        "kind": "missing",
        "summary": "The README says which JDK builds the project and not which Java runs the server. Its Requirements name JDK 21, and its hosting section sends the server jar to \"a host that runs a JVM\", with no release.",
        "evidence": [
          "`README.md:32` — \"JDK 21\", the one Java release the README names",
          "`README.md:69-70` — the server jar is deployed \"to a host that runs a JVM or containers\""
        ]
      },
      "asBuilt": {
        "state": "pending"
      }
    }
  ],
  "impact": null,
  "tests": null,
  "roadmap": null,
  "followUps": [],
  "documents": [],
  "notes": {},
  "links": {
    "workBoard": "../index.html",
    "repoBoard": "../../dashboards/index.html"
  }
}
);
