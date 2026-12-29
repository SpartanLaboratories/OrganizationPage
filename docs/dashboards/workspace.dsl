// OrganizationPage — C4 model as code (Structurizr DSL): the repository's systems and how they interact. Source of truth for docs/dashboards/index.html.
// As-is at OrganizationPage docs/issue-131-roadmap-live-boards cb61725 (2026-12-29), the Gradle modules at 0.1.0. Code is authoritative on any conflict.
// The parts tagged Planned are designed in docs/plans/12-untracked-yarn-lock/architecture.md and docs/plans/131-roadmap-live-boards/architecture.md and not built: they are drawn dashed. The containers' built pieces are the containers themselves.
workspace "OrganizationPage" "The Spartan Laboratories website, the deployment system that puts it live and the boards publish beside it." {

    !identifiers hierarchical

    model {
        visitor    = person "Visitor" "Reads the organization's site in a browser."
        maintainer = person "Maintainer" "Pushes changes, checks the staging site in a browser, approves production and starts the first boards publish."
        github     = softwareSystem "GitHub" "Runs the workflows, holds the production environment's required reviewers and the listed repositories." "External"
        spaceship  = softwareSystem "Spaceship hosting" "Shared web hosting reached over FTPS: the production, staging, documents and boards folders." "External"
        dashboards = softwareSystem ".dashboards" "The repository of the library that draws boards from their data, and of the contract of that data." "External"
        sender     = softwareSystem "The sender of board updates" "Planned: judges a change of a board, builds the public documents from a closed list and sends each with a counter. Kept outside these repositories." "External,Planned"

        repo = softwareSystem "OrganizationPage" "The Spartan Laboratories website: three Gradle modules, the workflows that deploy them, the boards publish with its page maker, and the workflows' tests." {
            shared = container "shared" "Data models, API routes, JSON configuration and the site copy." "Kotlin Multiplatform (JVM + JS) · 0.1.0" {
                // ---- planned, not built (drawn dashed and faded; only Planned is dashed) ----
                writeInterface = component "The write interface's wire forms" "Planned: what the sender sends to the live service and what the service answers, beside the API routes." "Kotlin, package shared.live" "Internal,Planned"
            }
            server = container "server" "The JSON API under /api, the compiled frontend and the API reference, as one runnable jar for Java 21 or later." "Ktor on Netty, Kotlin/JVM · 0.1.0"
            web    = container "web" "The browser UI, built to a static site of index.html, web.js, the logo and the API reference under docs/api/." "Compose HTML, Kotlin/JS · 0.1.0" {
                // ---- planned, not built (drawn dashed and faded; only Planned is dashed) ----
                lockRule = component "The lock rule" "Planned: the committed kotlin-js-store/yarn.lock and three yarn settings in the root build file; a lock file that is missing or no longer matches fails the build and names kotlinUpgradeYarnLock, and nothing replaces the file by itself." "Kotlin Gradle plugin yarn settings · yarn.lock · .gitattributes" "Internal,Planned"
            }
            deploy = container "deployment" "The site path through staging and approval to production, and the docs/ path straight to the documents folder. Its regression tests are the test-only workflow-checks module." "GitHub Actions workflows, two composite actions and a test-only Gradle module" {
                // ---- planned, not built (drawn dashed and faded; only Planned is dashed) ----
                gradleJob            = component "The Gradle job" "Planned: runs one Gradle command for each of the three jobs that run Gradle: restores what is stored, probes with --offline, fetches what is missing in up to four attempts, then builds once." "Composite action .github/actions/gradle-job" "Internal,Planned"
                storeDefinition      = component "The store definition" "Planned: the dependency store's two parts, the Gradle part and the npm part, their folders, deciding files and keys, and the look-up, restore and save of each." "Composite action .github/actions/dependency-store on actions/cache" "Internal,Planned"
                dependenciesWorkflow = component "The dependencies workflow" "Planned: OrganizationPage Dependencies, the one workflow that saves to the dependency store: it fills or carries over what is absent, checks the three commands with every download host out of reach, saves, and on main keeps the entries read once a day." "GitHub Actions workflow .github/workflows/dependencies.yml" "Internal,Planned"
                frontJob             = component "The front job" "Planned: a job of the deploy workflow in front of build that calls the dependencies workflow, so the site is built on a checked set; build, staging and production are skipped when it fails." "GitHub Actions job in deploy-spaceship.yml" "Internal,Planned"
                serviceArtifact      = component "The live service's artifact" "Planned: an artifact of its own beside the site's, uploaded to staging and, after a person's approval, to production, with a check that the new release answers." "deploy-spaceship.yml and the spaceship-deploy action" "Internal,Planned"
            }
            boards = container "boards publish" "Puts the boards and plan documents that each listed repository commits on the live site under /boards/, and makes web pages of the documents." "GitHub Actions workflow, bash and Node.js scripts, a Kotlin/JVM program" {
                // ---- planned, not built (drawn dashed and faded; only Planned is dashed) ----
                boardLink = component "The link to a board with no copy" "Planned: links.js leads a link to a board that no copy holds to that board's address at /view/." "JavaScript, links.js" "Internal,Planned"
            }

            // ---- planned, not built (drawn dashed and faded; only Planned is dashed) ----
            liveService = container "live service" "Planned: takes each change of a running board's public documents, checks the sender's token and the counter, and stores the document beside an index for every reader. It never reads what a board says." "Module live-service, Kotlin Multiplatform with a host for Node.js" "Planned" {
                liveStore = component "The live store" "Planned: the indexes and every public document as files under live.spartanlaboratories.org/data/, open to any reader. Their form is the library's contract." "JSON files" "Internal,Planned"
            }
            boardView = container "board view" "Planned: a board's page at /view/. It reads the address, follows the live store, says whether the board is live, and hands over to the committed copy." "Module board-view, Kotlin/JS as ES modules" "Planned" {
                todaysPages = component "Today's pages and their script" "Planned: today's three board pages shown on live data by one script, in the folder today/. Thrown away once the look draws every such board." "HTML and plain JavaScript" "Internal,Planned"
                trialPages  = component "The trial pages" "Planned: show a drawing on live data at /try/ before any board uses it." "HTML and Kotlin/JS" "Internal,Planned"
                chooser     = component "The Chooser" "Planned: picks the drawing for a board and a browser, starts it, and finds what stands in where it cannot draw." "Kotlin/JS, package boardview.choice" "Internal,Planned"
            }
            drawings = container "drawings" "Planned: every released drawing the site has taken, one folder for each version, served at /drawings/, with the script that takes a release and the checks." "Folder drawings/, built files" "Planned" {
                setting = component "The setting" "Planned: drawings.json, which lists the drawings the site has taken and the order they are tried in. It changes through staging and approval." "JSON" "Internal,Planned"
            }
        }

        visitor -> repo.web "Reads the site in a browser"
        maintainer -> repo.deploy "Pushes, checks staging, approves production"
        repo.web -> repo.shared "Renders its models and bundled copy; packages its API reference"
        repo.server -> repo.shared "Serves its models and copy"
        repo.server -> repo.web "Embeds its production bundle under /static"
        repo.web -> repo.server "Fetches /api/organization when served by it; packages its API reference"
        repo.deploy -> repo.web "Builds and uploads its production bundle, API reference included"
        repo.deploy -> repo.server "Runs its tests; CI builds its jar"
        repo.deploy -> repo.shared "Runs its tests"
        repo.deploy -> github "Runs on Actions; reads the production environment's protection rules"
        repo.deploy -> spaceship "Uploads staging, production and docs/ over FTPS"
        maintainer -> repo.boards "Sets the size limit; starts the first publish by hand"
        repo.boards -> repo.deploy "Reads the production and staging folders through its site-folders action"
        repo.deploy -> repo.boards "Tests its workflow and scripts in workflow-checks"
        repo.boards -> github "Runs on Actions; reads the listed repositories' boards and documents"
        repo.boards -> spaceship "Uploads the copies and the index over FTPS; asks the site for each file"

        // ---- planned (dashed: one end is Planned) ----
        repo.deploy.frontJob -> repo.deploy.dependenciesWorkflow "Calls it before build starts"
        repo.deploy.dependenciesWorkflow -> repo.deploy.storeDefinition "Looks up, restores and saves the two parts"
        repo.deploy.dependenciesWorkflow -> repo.deploy.gradleJob "Checks each of the three commands with every host cut off"
        repo.deploy.gradleJob -> repo.deploy.storeDefinition "Restores both parts before the probe"
        repo.deploy.storeDefinition -> github "Keeps the entries in GitHub's cache"
        repo.web.lockRule -> repo.deploy.storeDefinition "Its lock file decides the npm part's key"
        visitor -> repo.boardView "Reads a running board at its address"
        sender -> repo.liveService "Sends a board's public documents, each with a counter"
        repo.liveService -> repo.shared.writeInterface "Takes and answers in its forms"
        repo.liveService -> repo.liveService.liveStore "Renames each document into place, then the index"
        repo.liveService -> spaceship "Runs there as a Node.js application"
        repo.deploy.serviceArtifact -> repo.liveService "Brings its code to staging and to production"
        repo.deploy.serviceArtifact -> spaceship "Uploads it apart from the site"
        repo.web -> repo.boardView "Carries its pages, view/ and try/"
        repo.web -> repo.drawings "Carries them, drawings/"
        repo.boardView -> repo.liveService.liveStore "Asks for the index every few seconds, then for what changed"
        repo.boardView -> repo.boards "Reads a copy's record and data; leads to its committed page"
        repo.boardView -> repo.boardView.todaysPages "Hands it the document and the live state"
        repo.boardView -> repo.boardView.chooser "Asks it for a drawing"
        repo.boardView.trialPages -> repo.liveService.liveStore "Follows the same data"
        repo.boardView.trialPages -> repo.drawings "Shows one that no board uses yet"
        repo.boardView.chooser -> repo.drawings.setting "Reads the order"
        repo.boardView.chooser -> repo.drawings "Starts the drawing"
        repo.boards.boardLink -> repo.boardView "Leads to a board's address"
        repo.drawings -> dashboards "Takes each released drawing"
    }

    views {
        systemContext repo "Context" "OrganizationPage and who touches it, as built at docs/issue-131-roadmap-live-boards cb61725." {
            include *
            autoLayout lr
        }
        container repo "Containers" "The systems in the repository, as built at docs/issue-131-roadmap-live-boards cb61725." {
            include *
            autoLayout lr
        }
        component repo.deploy "DeploymentParts" "The deployment system's planned parts for Gradle jobs that outlast a download outage, all dashed: its built workflows are the container itself." {
            include *
            autoLayout lr
        }
        component repo.boardView "BoardViewParts" "The board view's planned parts, all dashed: nothing of it is built." {
            include *
            autoLayout lr
        }
        dynamic repo "SitePush" "A push to main that changes the site, from build to production, as built at docs/issue-131-roadmap-live-boards cb61725." {
            maintainer -> repo.deploy "push to main, outside docs/ or under docs/brand/ or docs/dokka/"
            repo.deploy -> repo.web "jsBrowserDistribution with the API reference, then the site artifact"
            repo.deploy -> spaceship "mark every page, then upload to the staging folder"
            maintainer -> repo.deploy "approve the production environment"
            repo.deploy -> github "read the environment's protection rules"
            repo.deploy -> spaceship "upload the same artifact to production"
            autoLayout lr
        }
        styles {
            element "Person"          { shape person  background #08427b color #ffffff }
            element "Software System" { background #1168bd color #ffffff }
            element "External"        { background #999999 color #ffffff }
            element "Container"       { background #438dd5 color #ffffff }
            element "Component"       { background #85bbf0 color #000000 }
            element "Internal"        { background #c6dcf5 color #000000 }
            element "Standalone"      { background #eeeeee color #000000 border dotted }
            element "Planned"         { background #ffffff color #666666 border dashed opacity 60 }
        }
    }
}
