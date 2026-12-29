// boards publish — C4 model as code (Structurizr DSL).
// Source of truth for the structure shown on docs/dashboards/boards-publish/. The board's C4 tab is rendered from this file.
// As-is at OrganizationPage docs/issue-131-roadmap-live-boards cb61725 (2026-12-29). Code is authoritative on any conflict.
workspace "OrganizationPage" "The Spartan Laboratories website and what puts it, the documents and the boards live." {

    !identifiers hierarchical

    model {
        reader     = person "Reader" "Opens a repository's boards and documents on the website."
        maintainer = person "Maintainer" "Sets the size limit, starts the first publish by hand and settles what a failed run names."
        github     = softwareSystem "GitHub" "Runs the workflow and holds the listed repositories." "External"
        spaceship  = softwareSystem "Spaceship hosting" "Shared web hosting: the site that serves /boards/, and the FTP server its folders are written through." "External"

        repo = softwareSystem "OrganizationPage" "The Spartan Laboratories website and what puts it, the documents and the boards live." {
            deploy = container "deployment" "The site's and the documents' workflows, and the site-folders action that holds the two folder defaults." "GitHub Actions workflows, composite actions and a test-only Gradle module"
            boards = container "boards publish" "Puts the boards and plan documents that each repository on the org work board commits on the live site under /boards/, and makes web pages of the documents." "GitHub Actions workflow, bash and Node.js scripts, a Kotlin/JVM program" {

                // ---- the workflow and its scripts ----
                workflow      = component "publish-boards.yml" "Starts on a timer, on a push, through GitHub's API and by hand; runs queue. Two jobs: Compare and prepare, then Upload and report." "GitHub Actions workflow" "Public"
                target        = component "check-target.sh" "Works out the boards folder and refuses one that is, sits inside, or contains the staging or the documents folder." "bash" "Internal"
                compare       = component "compare.sh" "Reads the list, the records on the site and what GitHub shows of each repository, and decides what becomes of each copy." "bash, jq, curl, git" "Internal"
                fetch         = component "fetch.sh" "Fetches docs/plans and docs/dashboards of each repository to publish, byte for byte, and holds a repository back when refuse.sh or the tree listing finds a file that must not be published." "bash, git" "Internal"
                limit         = component "limit.sh" "Counts the prepared copies and holds the total to SPACESHIP_BOARDS_MAX_MB." "bash, jq" "Internal"
                publishCopies = component "publish-copies.sh" "Runs the uploader for one copy after another, removals first; starts none after 55 minutes or once the server gave no login." "bash" "Internal"
                uploader      = component "upload-folder.mjs" "Writes one folder under /boards/ by absolute paths, and confirms it by what the site then serves." "Node.js, with a committed basic-ftp 6.2.8" "Internal"
                report        = component "report.sh" "Writes the run's summary and fails the run when anything was amiss." "bash, jq" "Internal"
                common        = component "common.sh" "What the scripts share: how git and curl reach GitHub, the questions to GitHub and the site, the name rules." "bash, sourced" "Internal"

                // ---- the page maker, the module board-pages ----
                plan          = component "The plan and the results" "Main, Plan, CopyResult and LiveCopies: read what the run decided and what became of each copy, and work out which copies stand." "Kotlin, kotlinx.serialization" "Internal"
                copies        = component "RepositoryPages" "Makes one repository's copy: its files as committed, its documents as pages, a listing for each folder without an index, its own page." "Kotlin" "Internal"
                converter     = component "DocumentConverter" "Turns one Markdown document into safe HTML, with GitHub's anchors and only a short list of raw HTML." "Kotlin, commonmark-java, jsoup" "Internal"
                docLinks      = component "DocumentLinks" "Leads a document's links to the copy, or to the file on GitHub." "Kotlin" "Internal"
                layout        = component "PageLayout" "Puts the frame and the page policy around a page's content." "Kotlin" "Internal"
                index         = component "SiteFiles" "Writes the index at /boards/ and the files every page shares under /boards/_site/." "Kotlin" "Internal"
                shared        = component "The shared files" "links.js, theme.js, diagrams.js, pages.css and Mermaid 11.17.2, loaded by the pages in the reader's browser; a copied board loads links.js alone." "JavaScript and CSS" "Internal"

                // ---- planned, not built (drawn dashed and faded; only Planned is dashed) ----
                boardLink     = component "The link to a board with no copy" "Planned: links.js leads a link to a board that no copy holds to that board's address at /view/." "JavaScript, links.js" "Internal,Planned"
            }

            // ---- planned, not built (drawn dashed and faded; only Planned is dashed) ----
            boardView = container "board view" "Planned: a board's page at /view/, live while its work runs." "Kotlin/JS" "Planned"
        }

        // People and systems
        maintainer -> repo.boards.workflow "Starts the first publish by hand; sends a copy again; settles what a failed run names"
        github -> repo.boards.workflow "Starts it twice an hour, on a push and through its API"
        reader -> spaceship "Opens /boards/ on the site"
        reader -> repo.boards.shared "Loads them in the browser"

        // The two jobs
        repo.boards.workflow -> repo.deploy "Reads the site folders through its site-folders action"
        repo.boards.workflow -> repo.boards.target "Step 1 of the first job"
        repo.boards.workflow -> repo.boards.compare "Compares with what is live"
        repo.boards.workflow -> repo.boards.fetch "Fetches what changed"
        repo.boards.workflow -> repo.boards.plan "Starts the page maker: pages, then site"
        repo.boards.workflow -> repo.boards.limit "Settles what is sent"
        repo.boards.workflow -> repo.boards.publishCopies "Uploads the copies, in the second job"
        repo.boards.workflow -> repo.boards.uploader "Uploads the index, in the second job"
        repo.boards.workflow -> repo.boards.report "Ends the run with it"
        repo.boards.publishCopies -> repo.boards.uploader "Starts it for each copy, 30 minutes at most"

        // What the scripts share and speak to
        repo.boards.compare -> repo.boards.common "Asks through"
        repo.boards.fetch -> repo.boards.common "Fetches through"
        repo.boards.publishCopies -> repo.boards.common "Asks through"
        repo.boards.compare -> github "Asks for each repository's visibility, head and folders"
        repo.boards.fetch -> github "Fetches the two folders' files"
        repo.boards.publishCopies -> github "Asks once more, before each copy, whether it is public"
        repo.boards.compare -> spaceship "Reads the records the site serves"
        repo.boards.uploader -> spaceship "Writes over FTPS; asks the site for every file"

        // Inside the page maker
        repo.boards.plan -> repo.boards.copies "Makes each copy that changes"
        repo.boards.plan -> repo.boards.index "Writes the index after the uploads"
        repo.boards.copies -> repo.boards.converter "Converts each document"
        repo.boards.copies -> repo.boards.layout "Frames each page"
        repo.boards.index -> repo.boards.layout "Frames the index"
        repo.boards.converter -> repo.boards.docLinks "Settles each address"
        repo.boards.index -> repo.boards.shared "Writes them, links.js with the list of copies"

        // ---- planned (dashed: one end is Planned) ----
        repo.boards.shared -> repo.boards.boardLink "links.js gains it"
        repo.boards.boardLink -> repo.boardView "Leads to a board's address"
        repo.boardView -> repo.boards "Reads a copy's record and data; leads to its committed page"
    }

    views {
        systemContext repo "Context" "The website's repository and who touches the boards publish." {
            include *
            autoLayout lr
        }

        container repo "Containers" "The boards publish beside the deployment system whose folder defaults it reads." {
            include *
            autoLayout lr
        }

        component repo.boards "Components" "The boards publish as built at docs/issue-131-roadmap-live-boards cb61725." {
            include *
            autoLayout tb
        }

        dynamic repo.boards "OneRun" "One run that publishes a changed copy, as built." {
            github -> repo.boards.workflow "timer, push or API"
            repo.boards.workflow -> repo.boards.target "check the boards folder"
            repo.boards.workflow -> repo.boards.compare "compare with what is live"
            repo.boards.compare -> spaceship "the index's record and each copy's record"
            repo.boards.compare -> github "each repository: public, head, folders"
            repo.boards.workflow -> repo.boards.fetch "fetch what changed"
            repo.boards.workflow -> repo.boards.plan "board-pages pages"
            repo.boards.workflow -> repo.boards.limit "hold the total to the limit"
            repo.boards.workflow -> repo.boards.publishCopies "second job, with the login"
            repo.boards.publishCopies -> repo.boards.uploader "one copy after another"
            repo.boards.uploader -> spaceship "record, files, record, each confirmed by the site"
            repo.boards.workflow -> repo.boards.plan "board-pages site"
            repo.boards.workflow -> repo.boards.uploader "upload the index"
            repo.boards.workflow -> repo.boards.report "summary, and the run's failure"
            autoLayout lr
        }

        styles {
            element "Person"          { shape person  background #08427b color #ffffff }
            element "Software System" { background #1168bd color #ffffff }
            element "External"        { background #999999 color #ffffff }
            element "Container"       { background #438dd5 color #ffffff }
            element "Component"       { background #85bbf0 color #000000 }
            element "Internal"        { background #c6dcf5 color #000000 border solid }
            element "Planned"         { background #ffffff color #666666 border dashed opacity 60 }
        }
    }
}
