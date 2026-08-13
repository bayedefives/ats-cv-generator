"use strict";


/* =========================================
   HELPER
========================================= */

function $(id) {
    return document.getElementById(id);
}


/* =========================================
   STATE
========================================= */

const state = {

    experience: [],

    education: [],

    certification: [],

    project: []

};


/* =========================================
   BASIC INPUTS
========================================= */

const basicFields = [

    "fullName",
    "headline",
    "phone",
    "email",
    "location",
    "linkedin",
    "summary",
    "skills",
    "languages",
    "jobDescription"

];


basicFields.forEach(function (id) {

    const element = $(id);

    if (element) {

        element.addEventListener("input", updateEverything);

    }

});


/* =========================================
   BUTTONS
========================================= */

$("addExperience").addEventListener(
    "click",
    function () {

        addItem("experience");

    }
);


$("addEducation").addEventListener(
    "click",
    function () {

        addItem("education");

    }
);


$("addCertification").addEventListener(
    "click",
    function () {

        addItem("certification");

    }
);


$("addProject").addEventListener(
    "click",
    function () {

        addItem("project");

    }
);


$("printTop").addEventListener(
    "click",
    printCV
);


$("printBottom").addEventListener(
    "click",
    printCV
);


$("printPreview").addEventListener(
    "click",
    printCV
);


$("clearAll").addEventListener(
    "click",
    clearCV
);


/* =========================================
   PRINT
========================================= */

function printCV() {

    window.print();

}


/* =========================================
   ADD ITEM
========================================= */

function addItem(type) {

    const template =
        $(type + "Template");

    const container =
        $(type + "Fields");

    if (!template || !container) {

        return;

    }


    const fragment =
        template.content.cloneNode(true);

    const card =
        fragment.querySelector(".repeat-card");


    const item = {};


    state[type].push(item);


    /*
        Add input listeners
    */

    const inputs =
        card.querySelectorAll("[data-key]");


    inputs.forEach(function (input) {

        input.addEventListener(
            "input",
            function () {

                item[input.dataset.key] =
                    input.value;

                updateEverything();

            }
        );

    });


    /*
        Remove button
    */

    const removeButton =
        card.querySelector(".remove-btn");


    removeButton.addEventListener(
        "click",
        function () {

            const index =
                state[type].indexOf(item);


            if (index !== -1) {

                state[type].splice(
                    index,
                    1
                );

            }


            renderFormItems(type);

            updateEverything();

        }
    );


    container.appendChild(fragment);


    updateEverything();

}


/* =========================================
   RENDER FORM ITEMS
========================================= */

function renderFormItems(type) {

    const container =
        $(type + "Fields");


    container.innerHTML = "";


    state[type].forEach(function (item) {

        const template =
            $(type + "Template");


        const fragment =
            template.content.cloneNode(true);


        const card =
            fragment.querySelector(".repeat-card");


        const inputs =
            card.querySelectorAll("[data-key]");


        inputs.forEach(function (input) {

            const key =
                input.dataset.key;


            input.value =
                item[key] || "";


            input.addEventListener(
                "input",
                function () {

                    item[key] =
                        input.value;


                    updateEverything();

                }
            );

        });


        const removeButton =
            card.querySelector(".remove-btn");


        removeButton.addEventListener(
            "click",
            function () {

                const index =
                    state[type].indexOf(item);


                if (index !== -1) {

                    state[type].splice(
                        index,
                        1
                    );

                }


                renderFormItems(type);

                updateEverything();

            }
        );


        container.appendChild(fragment);

    });

}


/* =========================================
   CHECK OBJECT VALUES
========================================= */

function hasValues(item) {

    return Object.values(item).some(
        function (value) {

            return String(value || "").trim() !== "";

        }
    );

}


/* =========================================
   ESCAPE HTML
========================================= */

function escapeHTML(value) {

    return String(value || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");

}


/* =========================================
   BULLETS
========================================= */

function createBullets(text) {

    if (!text) {

        return "";

    }


    const bullets =
        text
            .split("\n")
            .map(function (line) {

                return line.trim();

            })
            .filter(Boolean);


    if (bullets.length === 0) {

        return "";

    }


    return `
        <ul class="cv-bullets">

            ${bullets.map(function (bullet) {

                return `
                    <li>
                        ${escapeHTML(bullet)}
                    </li>
                `;

            }).join("")}

        </ul>
    `;

}


/* =========================================
   SECTION VISIBILITY
========================================= */

function setSection(
    sectionId,
    shouldShow,
    renderFunction
) {

    const section =
        $(sectionId);


    if (!section) {

        return;

    }


    section.style.display =
        shouldShow ? "" : "none";


    if (shouldShow) {

        renderFunction();

    }

}


/* =========================================
   UPDATE EVERYTHING
========================================= */

function updateEverything() {

    updateCV();

    updateATS();

    updateJobMatcher();

}


/* =========================================
   UPDATE CV
========================================= */

function updateCV() {


    /* NAME */

    const name =
        $("fullName").value.trim();


    $("cvName").textContent =
        name || "YOUR NAME";


    /* TITLE */

    const headline =
        $("headline").value.trim();


    $("cvHeadline").textContent =
        headline || "Professional Title";


    /* CONTACT */

    const contactValues = [

        $("phone").value.trim(),

        $("location").value.trim(),

        $("email").value.trim(),

        $("linkedin").value.trim()

    ].filter(Boolean);


    if (contactValues.length === 0) {

        $("cvContact").innerHTML = `
            <span>Phone</span>
            <span>Location</span>
            <span>Email</span>
            <span>LinkedIn</span>
        `;

    } else {

        $("cvContact").innerHTML =
            contactValues
                .map(function (value) {

                    return `
                        <span>
                            ${escapeHTML(value)}
                        </span>
                    `;

                })
                .join("");

    }


    /* SUMMARY */

    const summary =
        $("summary").value.trim();


    setSection(
        "summarySection",
        summary.length > 0,
        function () {

            $("cvSummary").textContent =
                summary;

        }
    );


    /* EXPERIENCE */

    const experiences =
        state.experience.filter(hasValues);


    setSection(
        "experienceSection",
        experiences.length > 0,
        function () {

            $("cvExperience").innerHTML =
                experiences.map(function (item) {

                    return `

                        <div class="cv-item">

                            <h4>
                                ${escapeHTML(item.title || "")}
                            </h4>

                            <div class="cv-company">
                                ${escapeHTML(item.company || "")}
                            </div>

                            <div class="cv-meta">

                                ${escapeHTML(item.dates || "")}

                                ${
                                    item.location
                                        ? " | " +
                                          escapeHTML(item.location)
                                        : ""
                                }

                            </div>

                            ${createBullets(item.bullets)}

                        </div>

                    `;

                }).join("");

        }
    );


    /* EDUCATION */

    const education =
        state.education.filter(hasValues);


    setSection(
        "educationSection",
        education.length > 0,
        function () {

            $("cvEducation").innerHTML = `

                <div class="cv-edu">

                    ${
                        education.map(function (item) {

                            return `

                                <div class="cv-item">

                                    <h4>
                                        ${escapeHTML(
                                            item.qualification || ""
                                        )}
                                    </h4>

                                    <div class="cv-company">
                                        ${escapeHTML(
                                            item.institution || ""
                                        )}
                                    </div>

                                    <div class="cv-meta">

                                        ${escapeHTML(
                                            item.dates || ""
                                        )}

                                        ${
                                            item.location
                                                ? " | " +
                                                  escapeHTML(
                                                      item.location
                                                  )
                                                : ""
                                        }

                                    </div>

                                </div>

                            `;

                        }).join("")
                    }

                </div>

            `;

        }
    );


    /* SKILLS */

    const skills =
        $("skills").value.trim();


    setSection(
        "skillsSection",
        skills.length > 0,
        function () {

            $("cvSkills").textContent =

                skills
                    .split(",")
                    .map(function (skill) {

                        return skill.trim();

                    })
                    .filter(Boolean)
                    .join("  •  ");

        }
    );


    /* CERTIFICATIONS */

    const certifications =
        state.certification.filter(hasValues);


    setSection(
        "certificationSection",
        certifications.length > 0,
        function () {

            $("cvCertifications").innerHTML =

                certifications.map(function (item) {

                    return `

                        <div class="cv-item">

                            <h4>
                                ${escapeHTML(
                                    item.name || ""
                                )}
                            </h4>

                            <div class="cv-meta">
                                ${escapeHTML(
                                    item.issuer || ""
                                )}
                            </div>

                        </div>

                    `;

                }).join("");

        }
    );


    /* PROJECTS */

    const projects =
        state.project.filter(hasValues);


    setSection(
        "projectSection",
        projects.length > 0,
        function () {

            $("cvProjects").innerHTML =

                projects.map(function (item) {

                    return `

                        <div class="cv-item">

                            <h4>
                                ${escapeHTML(
                                    item.name || ""
                                )}
                            </h4>

                            <p>
                                ${escapeHTML(
                                    item.description || ""
                                )}
                            </p>

                        </div>

                    `;

                }).join("");

        }
    );


    /* LANGUAGES */

    const languages =
        $("languages").value.trim();


    setSection(
        "languageSection",
        languages.length > 0,
        function () {

            $("cvLanguages").textContent =

                languages
                    .split(",")
                    .map(function (language) {

                        return language.trim();

                    })
                    .filter(Boolean)
                    .join("  •  ");

        }
    );

}


/* =========================================
   ATS CHECKER
========================================= */

function updateATS() {

    const checks = [

        [
            "Full name",
            $("fullName").value.trim().length > 0
        ],

        [
            "Professional title",
            $("headline").value.trim().length > 0
        ],

        [
            "Contact information",
            $("email").value.trim().length > 0 ||
            $("phone").value.trim().length > 0
        ],

        [
            "Professional summary",
            $("summary").value.trim().length >= 60
        ],

        [
            "Experience",
            state.experience.some(hasValues)
        ],

        [
            "Education",
            state.education.some(hasValues)
        ],

        [
            "Skills",
            $("skills").value.trim().length >= 3
        ],

        [
            "Standard section structure",
            true
        ],

        [
            "No photo required",
            true
        ],

        [
            "No tables / text boxes",
            true
        ]

    ];


    const passed =
        checks.filter(
            function (check) {

                return check[1];

            }
        ).length;


    const score =
        Math.round(
            (passed / checks.length) * 100
        );


    $("atsScore").textContent =
        score + "%";


    if (score >= 90) {

        $("atsMessage").textContent =
            "Strong ATS-ready structure.";

    } else if (score >= 70) {

        $("atsMessage").textContent =
            "Good start. Add the missing sections.";

    } else {

        $("atsMessage").textContent =
            "Complete more of your CV for a stronger result.";

    }


    $("atsChecks").innerHTML =

        checks.map(function (check) {

            const label =
                check[0];

            const passed =
                check[1];


            return `

                <div class="
                    check
                    ${passed ? "ok" : "warn"}
                ">

                    ${passed ? "✓" : "!"}

                    ${escapeHTML(label)}

                </div>

            `;

        }).join("");

}


/* =========================================
   COLLECT CV TEXT
========================================= */

function collectCVText() {

    const normalText =
        basicFields
            .filter(function (id) {

                return id !== "jobDescription";

            })
            .map(function (id) {

                return $(id).value;

            });


    const repeatableText =
        Object.values(state)
            .flatMap(function (items) {

                return items.flatMap(
                    function (item) {

                        return Object.values(item);

                    }
                );

            });


    return [

        ...normalText,

        ...repeatableText

    ].join(" ");

}


/* =========================================
   JOB DESCRIPTION MATCHER
========================================= */

function updateJobMatcher() {

    const jobDescription =
        $("jobDescription")
            .value
            .toLowerCase()
            .trim();


    if (!jobDescription) {

        $("matchResult").className =
            "match-result";


        $("matchResult").innerHTML = `

            <strong>
                Keyword match
            </strong>

            <span>
                Add a job description to see the match.
            </span>

        `;

        return;

    }


    const cvText =
        collectCVText().toLowerCase();


    const stopWords = new Set([

        "the",
        "and",
        "for",
        "with",
        "that",
        "this",
        "from",
        "your",
        "you",
        "are",
        "our",
        "will",
        "have",
        "has",
        "not",
        "but",
        "can",
        "all",
        "job",
        "role",
        "work",
        "working",
        "their",
        "they",
        "about",
        "into",
        "than",
        "then",
        "what",
        "when",
        "where",
        "who",
        "how",
        "been",
        "being",
        "also",
        "using",
        "used",
        "looking",
        "required",
        "requirements",
        "experience",
        "skills",
        "years",
        "must",
        "should",
        "would",
        "could",
        "company",
        "team",
        "teams",
        "position"

    ]);


    const counts = {};


    const words =
        jobDescription
            .replace(/[^a-z0-9+#.]/gi, " ")
            .split(/\s+/);


    words.forEach(function (word) {

        if (
            word.length < 3 ||
            stopWords.has(word) ||
            /^[0-9]+$/.test(word)
        ) {

            return;

        }


        counts[word] =
            (counts[word] || 0) + 1;

    });


    const keywords =

        Object.entries(counts)

            .sort(function (a, b) {

                return b[1] - a[1];

            })

            .slice(0, 30)

            .map(function (entry) {

                return entry[0];

            });


    const found =
        keywords.filter(function (keyword) {

            return cvText.includes(keyword);

        });


    const missing =
        keywords
            .filter(function (keyword) {

                return !cvText.includes(keyword);

            })
            .slice(0, 12);


    const percentage =
        keywords.length === 0

            ? 0

            : Math.round(
                (found.length / keywords.length) * 100
            );


    $("matchResult").className =
        "match-result " +
        (percentage >= 70
            ? "match-good"
            : "");


    $("matchResult").innerHTML = `

        <strong>
            Keyword match: ${percentage}%
        </strong>

        <span>
            ${found.length}
            of
            ${keywords.length}
            important keywords found.
        </span>

        ${
            missing.length

                ? `

                    <span>

                        <b>
                            Consider adding:
                        </b>

                        ${missing
                            .map(escapeHTML)
                            .join(", ")}

                    </span>

                  `

                : `

                    <span>
                        Good keyword coverage.
                    </span>

                  `
        }

    `;

}


/* =========================================
   CLEAR EVERYTHING
========================================= */

function clearCV() {

    const confirmed =
        confirm(
            "Are you sure you want to clear your entire CV?"
        );


    if (!confirmed) {

        return;

    }


    basicFields.forEach(
        function (id) {

            $(id).value = "";

        }
    );


    Object.keys(state).forEach(
        function (key) {

            state[key] = [];

            $(key + "Fields").innerHTML = "";

        }
    );


    updateEverything();


    /*
        Start with one experience
        and one education field again.
    */

    addItem("experience");

    addItem("education");

}


/* =========================================
   INITIALIZE
========================================= */

addItem("experience");

addItem("education");

updateEverything();