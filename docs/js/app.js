const DATASETS = {
    actors: "actors.json",
    campaigns: "campaigns.json",
    reports: "reports.json",
    iocs: "iocs.json",
    malware: "malware.json",
    infrastructure: "infrastructure.json",
    cases: "cases.json"
};


async function loadJSON(file) {

    try {

        const response =
            await fetch(`data/${file}`);

        if (!response.ok) {
            throw new Error(
                `Unable to load ${file}`
            );
        }

        const data =
            await response.json();

        return Array.isArray(data)
            ? data
            : [];

    } catch (error) {

        console.error(error);

        return [];

    }
}


async function loadDatabase() {

    const database = {};

    for (const [name, file] of Object.entries(DATASETS)) {

        database[name] =
            await loadJSON(file);

    }

    return database;
}


/* =========================
   DASHBOARD COUNTERS
========================= */

function updateCounters(database) {

    const counters = {

        "actor-count":
            database.actors.length,

        "campaign-count":
            database.campaigns.length,

        "malware-count":
            database.malware.length,

        "ioc-count":
            database.iocs.length

    };


    Object.entries(counters)
        .forEach(([id, value]) => {

            const element =
                document.getElementById(id);

            if (element) {
                element.textContent = value;
            }

        });

}


/* =========================
   CAMPAIGNS
========================= */

function renderCampaigns(campaigns) {

    const container =
        document.getElementById(
            "campaign-list"
        );

    if (!container) return;


    if (!campaigns.length) {

        container.innerHTML = emptyState(
            "◎",
            "No published campaigns yet",
            "DHURANDHAR investigations will appear here after evidence validation and publication review."
        );

        return;

    }


    container.innerHTML =
        campaigns.map(campaign => {

            return `

                <article class="intel-card">

                    <span class="card-label">
                        ${escapeHTML(
                            campaign.id ||
                            "CAMPAIGN"
                        )}
                    </span>

                    <h3>
                        ${escapeHTML(
                            campaign.title ||
                            "Untitled Campaign"
                        )}
                    </h3>

                    <p>
                        ${escapeHTML(
                            campaign.summary ||
                            "No summary available."
                        )}
                    </p>

                    <div class="card-meta">

                        <span>
                            ${escapeHTML(
                                campaign.status ||
                                "Unknown"
                            )}
                        </span>

                        <span>
                            ${escapeHTML(
                                campaign.confidence ||
                                "Unassessed"
                            )}
                        </span>

                    </div>

                </article>

            `;

        }).join("");

}


/* =========================
   ACTORS
========================= */

function renderActors(actors) {

    const container =
        document.getElementById(
            "actor-list"
        );

    if (!container) return;


    if (!actors.length) {

        container.innerHTML = emptyState(
            "◈",
            "Actor database initializing",
            "Actor profiles will be published only when supported by documented evidence and reliable sources."
        );

        return;

    }


    container.innerHTML =
        actors.map(actor => {

            return `

                <article class="intel-card">

                    <span class="card-label">
                        THREAT ACTOR
                    </span>

                    <h3>
                        ${escapeHTML(
                            actor.name ||
                            "Unknown Actor"
                        )}
                    </h3>

                    <p>
                        ${escapeHTML(
                            actor.description ||
                            "No description available."
                        )}
                    </p>

                    <div class="card-meta">

                        <span>
                            ${escapeHTML(
                                actor.confidence ||
                                "Unassessed"
                            )}
                        </span>

                    </div>

                </article>

            `;

        }).join("");

}


/* =========================
   MALWARE
========================= */

function renderMalware(malware) {

    const container =
        document.getElementById(
            "malware-list"
        );

    if (!container) return;


    if (!malware.length) {

        container.innerHTML = emptyState(
            "◉",
            "Malware database initializing",
            "Malware profiles will appear after technically verified analysis."
        );

        return;

    }


    container.innerHTML =
        malware.map(item => {

            return `

                <article class="intel-card">

                    <span class="card-label">
                        MALWARE
                    </span>

                    <h3>
                        ${escapeHTML(
                            item.name ||
                            "Unknown Malware"
                        )}
                    </h3>

                    <p>
                        ${escapeHTML(
                            item.description ||
                            "No description available."
                        )}
                    </p>

                </article>

            `;

        }).join("");

}


/* =========================
   INFRASTRUCTURE
========================= */

function renderInfrastructure(
    infrastructure
) {

    const container =
        document.getElementById(
            "infrastructure-list"
        );

    if (!container) return;


    if (!infrastructure.length) {

        container.innerHTML = emptyState(
            "◎",
            "Infrastructure database initializing",
            "Verified infrastructure relationships will appear here."
        );

        return;

    }


    container.innerHTML =
        infrastructure.map(item => {

            return `

                <article class="intel-card">

                    <span class="card-label">
                        INFRASTRUCTURE
                    </span>

                    <h3>
                        ${escapeHTML(
                            item.value ||
                            item.name ||
                            "Infrastructure"
                        )}
                    </h3>

                    <p>
                        ${escapeHTML(
                            item.type ||
                            "Unknown type"
                        )}
                    </p>

                </article>

            `;

        }).join("");

}


/* =========================
   REPORTS
========================= */

function renderReports(reports) {

    const container =
        document.getElementById(
            "report-list"
        );

    if (!container) return;


    if (!reports.length) {

        container.innerHTML = emptyState(
            "▣",
            "No published reports yet",
            "Verified DHURANDHAR research will appear here after publication."
        );

        return;

    }


    container.innerHTML =
        reports.map(report => {

            return `

                <article class="intel-card">

                    <span class="card-label">
                        REPORT
                    </span>

                    <h3>
                        ${escapeHTML(
                            report.title ||
                            "Untitled Report"
                        )}
                    </h3>

                    <p>
                        ${escapeHTML(
                            report.summary ||
                            "No summary available."
                        )}
                    </p>

                    <div class="card-meta">

                        <span>
                            ${escapeHTML(
                                report.date ||
                                "Undated"
                            )}
                        </span>

                        <span>
                            ${escapeHTML(
                                report.status ||
                                "Published"
                            )}
                        </span>

                    </div>

                </article>

            `;

        }).join("");

}


/* =========================
   EMPTY STATE
========================= */

function emptyState(
    icon,
    title,
    description
) {

    return `

        <div class="empty-state">

            <div class="empty-icon">
                ${icon}
            </div>

            <h3>
                ${title}
            </h3>

            <p>
                ${description}
            </p>

        </div>

    `;

}


/* =========================
   SEARCH
========================= */

async function runSearch() {

    const input =
        document.getElementById(
            "intel-search"
        );

    const resultsContainer =
        document.getElementById(
            "search-results"
        );


    if (!input || !resultsContainer) {
        return;
    }


    const query =
        input.value
            .trim()
            .toLowerCase();


    if (!query) {

        resultsContainer.innerHTML = "";

        return;

    }


    const database =
        await loadDatabase();


    const results = [];


    Object.entries(database)
        .forEach(([type, records]) => {

            records.forEach(record => {

                const text =
                    JSON.stringify(record)
                        .toLowerCase();


                if (text.includes(query)) {

                    results.push({
                        type,
                        record
                    });

                }

            });

        });


    if (!results.length) {

        resultsContainer.innerHTML = `
            <div class="search-empty">
                No matching intelligence found.
            </div>
        `;

        return;

    }


    resultsContainer.innerHTML =
        results.map(result => {

            const record =
                result.record;


            const title =
                record.title ||
                record.name ||
                record.value ||
                record.id ||
                "Intelligence Record";


            return `

                <div class="search-result">

                    <span>
                        ${escapeHTML(
                            result.type
                        )}
                    </span>

                    <strong>
                        ${escapeHTML(
                            title
                        )}
                    </strong>

                </div>

            `;

        }).join("");

}


/* =========================
   HTML ESCAPE
========================= */

function escapeHTML(value) {

    return String(value)

        .replaceAll(
            "&",
            "&amp;"
        )

        .replaceAll(
            "<",
            "&lt;"
        )

        .replaceAll(
            ">",
            "&gt;"
        )

        .replaceAll(
            '"',
            "&quot;"
        )

        .replaceAll(
            "'",
            "&#039;"
        );

}


/* =========================
   INITIALIZATION
========================= */

async function initialize() {

    console.log(
        "APT-DHURANDHAR CTI platform initializing..."
    );


    const database =
        await loadDatabase();


    updateCounters(
        database
    );


    renderCampaigns(
        database.campaigns
    );


    renderActors(
        database.actors
    );


    renderMalware(
        database.malware
    );


    renderInfrastructure(
        database.infrastructure
    );


    renderReports(
        database.reports
    );


    const searchButton =
        document.getElementById(
            "search-button"
        );


    const searchInput =
        document.getElementById(
            "intel-search"
        );


    if (searchButton) {

        searchButton.addEventListener(
            "click",
            runSearch
        );

    }


    if (searchInput) {

        searchInput.addEventListener(
            "keydown",
            event => {

                if (
                    event.key === "Enter"
                ) {

                    runSearch();

                }

            }
        );

    }

}


document.addEventListener(
    "DOMContentLoaded",
    initialize
);