// OrganizationPage — C4 model as code (Structurizr DSL): the repository's systems and how they interact. Source of truth for docs/dashboards/index.html.
// As-is at OrganizationPage feat/issue-130-publish-repository-boards 383a08d (2026-12-29), the Gradle modules at 0.1.0. Code is authoritative on any conflict.
// The parts tagged Planned are designed in docs/plans/12-untracked-yarn-lock/architecture.md and not built: they are drawn dashed. The containers' built pieces are the containers themselves.
workspace "OrganizationPage" "The Spartan Laboratories website, the deployment system that puts it live and the boards publish beside it." {

    !identifiers hierarchical

    model {
        visitor    = person "Visitor" "Reads the organization's site in a browser."
        maintainer = person "Maintainer" "Pushes changes, checks the staging site in a browser, approves production and starts the first boards publish."
        github     = softwareSystem "GitHub" "Runs the workflows, holds the production environment's required reviewers and the listed repositories." "External"
        spaceship  = softwareSystem "Spaceship hosting" "Shared web hosting reached over FTPS: the production, staging, documents and boards folders." "External"

        repo = softwareSystem "OrganizationPage" "The Spartan Laboratories website: three Gradle modules, the workflows that deploy them, the boards publish with its page maker, and the workflows' tests." {
            shared = container "shared" "Data models, API routes, JSON configuration and the site copy." "Kotlin Multiplatform (JVM + JS) · 0.1.0"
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
            }
            boards = container "boards publish" "Puts the boards and plan documents that each listed repository commits on the live site under /boards/, and makes web pages of the documents. Nothing is live there until its first publish." "GitHub Actions workflow, bash and Node.js scripts, a Kotlin/JVM program"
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
    }

    views {
        systemContext repo "Context" "OrganizationPage and who touches it, as built at feat/issue-130-publish-repository-boards 383a08d." {
            include *
            autoLayout lr
        }
        container repo "Containers" "The systems in the repository, as built at feat/issue-130-publish-repository-boards 383a08d." {
            include *
            autoLayout lr
        }
        component repo.deploy "DeploymentParts" "The deployment system's planned parts for Gradle jobs that outlast a download outage, all dashed: its built workflows are the container itself." {
            include *
            autoLayout lr
        }
        dynamic repo "SitePush" "A push to main that changes the site, from build to production, as built at feat/issue-130-publish-repository-boards 383a08d." {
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
