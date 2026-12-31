console.log("JavaScript is connected!");
let name = "Anunay";
let age = 23;
let isProductManager = true;

console.log(name);
console.log(age);
console.log(isProductManager);
const exploreButton = document.getElementById("exploreButton");

const workSection = document.getElementById("work");

exploreButton.addEventListener("click", function() {
    workSection.scrollIntoView({
        behavior: "smooth"
    });
});

// SKILLS DATA

const skillsData = {

    product: [
        "PRD Documentation",
        "Requirement Gathering",
        "Prioritisation",
        "Product Research",
        "Competitive Analysis",
        "Agile / Scrum",
        "Stakeholder Management",
        "Delivery Management"
    ],

    growth: [
        "Product Metrics",
        "AARRR Framework",
        "User Acquisition",
        "Activation",
        "User Retention",
        "Conversion Funnels",
        "Product Psychology"
    ],

   technical: [
    "SQL",
    "Power BI",
    "Microsoft Excel"
    ],

    analytics: [
        "Data Analysis",
        "Excel Pivot Tables",
        "Google Sheets",
        "Power BI",
        "SQL",
        "Product Metrics",
        "Funnel Analysis"
    ],

    design: [
    "Figma",
    "Canva",
    "Notion",
    "Jira",
    "Wireframing",
    "User Personas",
    "PowerPoint"
],

    ai: [
        "ChatGPT",
        "AI-Assisted Research",
        "AI-Assisted Coding",
        "Prompt Engineering",
        "AI-Powered Productivity"
    ]

};


// FIND HTML ELEMENTS

const skillsContainer = document.getElementById("skillsContainer");

const categoryButtons = document.querySelectorAll(".category-btn");


// DISPLAY SKILLS

function displaySkills(category) {

    skillsContainer.innerHTML = "";

    skillsData[category].forEach(function(skill) {

        const skillElement = document.createElement("div");

        skillElement.className = "skill-tag";

        skillElement.textContent = skill;

        skillsContainer.appendChild(skillElement);

    });

}


// CATEGORY CLICK EVENTS

categoryButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        categoryButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        const selectedCategory = button.dataset.category;

        displaySkills(selectedCategory);

    });

});


// SHOW DEFAULT CATEGORY

displaySkills("product");

// INTERACTIVE PRODUCT THINKING CARD

const productStages = [
    {
        title: "Understand the problem",
        description: "Students often struggle to distinguish genuine internship opportunities from listings with unclear conditions or hidden fees."
    },
    {
        title: "Investigate the causes",
        description: "Look into unclear payment disclosures, missing company information, weak verification and limited transparency."
    },
    {
        title: "Identify opportunities",
        description: "Explore solutions such as company verification, transparent paid or unpaid labels and clear internship details."
    },
    {
        title: "Define success",
        description: "Measure improvements through verified listings, application completion rates, student trust and reported misleading opportunities."
    }
];

let currentStage = 0;

const nextStageButton = document.getElementById("nextStageButton");

nextStageButton.addEventListener("click", function () {

    currentStage = (currentStage + 1) % productStages.length;

    document.getElementById("stageNumber").textContent =
        `0${currentStage + 1} / 04`;

    document.getElementById("stageTitle").textContent =
        productStages[currentStage].title;

    document.getElementById("stageDescription").textContent =
        productStages[currentStage].description;

    nextStageButton.textContent =
        currentStage === 3 ? "Start again ↻" : "Next step →";

});

// PURPLE CURSOR FOLLOW EFFECT

document.addEventListener("pointermove", function(event) {

    if (event.pointerType !== "mouse") return;

    document.body.style.setProperty(
        "--mouse-x",
        event.clientX + "px"
    );

    document.body.style.setProperty(
        "--mouse-y",
        event.clientY + "px"
    );

});

/* ANIMATED 3D WIREFRAME SPHERE */

const sphereCanvas = document.getElementById("wireframeSphere");
const sphereCtx = sphereCanvas.getContext("2d");

let sphereWidth;
let sphereHeight;
let sphereRotation = 0;

function resizeSphere() {
    const rect = sphereCanvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    sphereWidth = rect.width;
    sphereHeight = rect.height;

    sphereCanvas.width = sphereWidth * dpr;
    sphereCanvas.height = sphereHeight * dpr;

    sphereCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function drawSphere() {

    sphereCtx.clearRect(0, 0, sphereWidth, sphereHeight);

    const isMobile = window.innerWidth <= 800;

const radius = (
    isMobile
        ? Math.max(sphereWidth, sphereHeight)
        : Math.min(sphereWidth, sphereHeight)
) * 0.47;;
    const centerX = sphereWidth / 2;
    const centerY = sphereHeight / 2;

    const rotation = sphereRotation;

    function project(lat, lon) {

        const x = Math.cos(lat) * Math.sin(lon);
        const y = Math.sin(lat);
        const z = Math.cos(lat) * Math.cos(lon);

        const rotatedX = x * Math.cos(rotation) - z * Math.sin(rotation);
        const rotatedZ = x * Math.sin(rotation) + z * Math.cos(rotation);

        return {
            x: centerX + rotatedX * radius,
            y: centerY - y * radius,
            z: rotatedZ
        };
    }

    function drawCurve(points) {

        for (let i = 0; i < points.length - 1; i++) {

            const a = points[i];
            const b = points[i + 1];

            const depth = (a.z + b.z) / 2;

            sphereCtx.beginPath();
            sphereCtx.moveTo(a.x, a.y);
            sphereCtx.lineTo(b.x, b.y);

            sphereCtx.strokeStyle =
                depth > 0
                    ? `rgba(220, 195, 255, ${0.15 + depth * 0.35})`
                    : `rgba(171, 104, 255, ${0.05 + (depth + 1) * 0.10})`;

            sphereCtx.lineWidth = depth > 0 ? 1.1 : 0.7;
            sphereCtx.stroke();
        }
    }

    // Latitude lines

    for (let lat = -1.35; lat <= 1.35; lat += 0.105) {

        const points = [];

        for (let lon = 0; lon <= Math.PI * 2; lon += 0.035) {
            points.push(project(lat, lon));
        }

        drawCurve(points);
    }

    // Longitude lines

    for (let lon = 0; lon < Math.PI * 2; lon += 0.105) {

        const points = [];

        for (let lat = -Math.PI / 2; lat <= Math.PI / 2; lat += 0.035) {
            points.push(project(lat, lon));
        }

        drawCurve(points);
    }

    // Slow rotation

    sphereRotation += 0.0015;

    requestAnimationFrame(drawSphere);
}

resizeSphere();
window.addEventListener("resize", resizeSphere);
drawSphere();



/* MOBILE NAVIGATION — FIXED SCROLL AND AUTO-CLOSE */

const menuToggle = document.getElementById("menuToggle");
const menuClose = document.getElementById("menuClose");
const navMenu = document.getElementById("navMenu");
const menuOverlay = document.getElementById("menuOverlay");

function openMenu() {
    navMenu.classList.add("active");
    menuOverlay.classList.add("active");
    document.body.classList.add("menu-open");

    menuToggle.setAttribute("aria-expanded", "true");
}

function closeMenu() {
    navMenu.classList.remove("active");
    menuOverlay.classList.remove("active");
    document.body.classList.remove("menu-open");

    menuToggle.setAttribute("aria-expanded", "false");
}

if (menuToggle && menuClose && navMenu && menuOverlay) {

    menuToggle.addEventListener("click", openMenu);

    menuClose.addEventListener("click", closeMenu);

    menuOverlay.addEventListener("click", closeMenu);

    // Smooth navigation for all navbar links

function smoothScrollTo(targetSection) {
    const start = window.scrollY;
    const header = document.querySelector("header");
    const headerHeight = header ? header.offsetHeight : 0;

    const end =
        targetSection.getBoundingClientRect().top +
        window.scrollY -
        headerHeight;

    const distance = end - start;
    const duration = 1400;
    let startTime = null;

    function step(time) {
        if (!startTime) startTime = time;

        const progress = Math.min(
            (time - startTime) / duration,
            1
        );

        const eased =
            progress < 0.5
                ? 4 * progress * progress * progress
                : 1 - Math.pow(-2 * progress + 2, 3) / 2;

        window.scrollTo(0, start + distance * eased);

        if (progress < 1) {
            requestAnimationFrame(step);
        }
    }

    requestAnimationFrame(step);
}

navMenu.querySelectorAll("a").forEach(function(link) {

    link.addEventListener("click", function(event) {

        const targetId = link.getAttribute("href");

        if (!targetId || !targetId.startsWith("#")) {
            closeMenu();
            return;
        }

        const targetSection = document.querySelector(targetId);

        if (targetSection) {
            event.preventDefault();

            closeMenu();

            history.replaceState(null, "", targetId);

            setTimeout(function() {
                smoothScrollTo(targetSection);
            }, 100);

        } else {
            closeMenu();
        }

    });

});
// Desktop navbar smooth scrolling

document.querySelectorAll("#navMenu a").forEach(function(link) {

    link.addEventListener("click", function(event) {

        if (window.innerWidth <= 900) return;

        const targetId = link.getAttribute("href");

        if (!targetId || !targetId.startsWith("#")) return;

        const targetSection = document.querySelector(targetId);

        if (!targetSection) return;

        event.preventDefault();

        history.replaceState(null, "", targetId);

        smoothScrollTo(targetSection);

    });

});


    document.addEventListener("keydown", function(event) {

        if (event.key === "Escape") {
            closeMenu();
        }

    });

}


/* ACTIVE NAVBAR SECTION DETECTION */

const navLinks = document.querySelectorAll("#navMenu a");

const sectionLinks = Array.from(navLinks)
    .map(link => {
        const href = link.getAttribute("href");

        if (!href || !href.startsWith("#")) return null;

        const section = document.querySelector(href);

        return section ? { link, section } : null;
    })
    .filter(Boolean);

function updateActiveNavigation() {
    const header = document.querySelector("header");
    const headerHeight = header ? header.offsetHeight : 0;

    // Detect the section currently passing below the navbar.
   const activationLine = Math.max(
    headerHeight + 30,
    window.innerHeight * 0.30
);

    let activeItem = sectionLinks[0];

    sectionLinks.forEach(item => {
        const sectionTop = item.section.getBoundingClientRect().top;

        if (sectionTop <= activationLine) {
            activeItem = item;
        }
    });

    if (!activeItem) return;

    sectionLinks.forEach(item => {
        item.link.classList.toggle(
            "active",
            item === activeItem
        );
    });
}

let navUpdatePending = false;

window.addEventListener("scroll", () => {
    if (navUpdatePending) return;

    navUpdatePending = true;

    requestAnimationFrame(() => {
        updateActiveNavigation();
        navUpdatePending = false;
    });
}, { passive: true });

window.addEventListener("resize", updateActiveNavigation);
window.addEventListener("load", updateActiveNavigation);

updateActiveNavigation();


/* ========================================
   INTERACTIVE EXPERIENCE TIMELINE
======================================== */

document.addEventListener("DOMContentLoaded", function () {

    const experienceTabs = document.querySelectorAll(".experience-tab");
    const experienceDetails = document.getElementById("experienceDetails");

    const experienceData = {

        myzkills: {
            period: "DECEMBER 2026 — PRESENT",
            role: "Product Management Intern",
            company: "MyZkills Academy LLP",
            description: "Developing product requirements for a career-development platform connecting learners, employers, mentors, instructors and educational institutions.",
            contributions: [
                "Created 10 user personas and mapped user journeys to identify user needs, pain points and product dependencies.",
                "Developed a master Product Requirements Document defining product vision, problem statements, MVP scope and functional requirements.",
                "Translated product requirements into user stories, acceptance criteria and role-based dashboard specifications.",
                "Defined internship-listing requirements covering eligibility, compensation transparency, mandatory fees, employer verification and review workflows.",
                "Developed a phased, automation-first product roadmap prioritising user impact, effort and product dependencies."
            ],
            tags: ["Product Discovery", "PRD", "User Personas", "Product Roadmapping", "MVP Scoping"]
        },

        kollegeapply: {
            period: "JUNE 2025 — AUGUST 2025",
            role: "Business Development Executive Intern",
            company: "KollegeApply",
            description: "Worked on lead management, customer discovery and admission funnel optimisation.",
            contributions: [
                "Analysed a lead funnel of 3,000+ prospects and identified three major conversion bottlenecks.",
                "Implemented lead re-engagement strategies that increased pipeline-to-admission conversion by 7.5% within eight weeks.",
                "Conducted 15+ customer discovery interviews to understand prospect behaviour and engagement challenges.",
                "Improved qualified-lead engagement by 20%+ through targeted communication and follow-up strategies.",
                "Developed CRM segmentation workflows to prioritise high-intent leads and improve lead management efficiency."
            ],
            tags: ["Funnel Analysis", "Customer Discovery", "Lead Management", "CRM", "Conversion Optimisation"]
        },

        ecell: {
            period: "JULY 2024 — MAY 2026",
            role: "Student Ambassador & Program Lead",
            company: "Entrepreneurship Cell, GNDU",
            description: "Worked on student engagement, event discoverability and entrepreneurship initiatives.",
            contributions: [
                "Conducted eight stakeholder interviews to identify challenges in event discoverability and student participation.",
                "Designed a Figma-based prototype and prioritised its MVP features using the MoSCoW framework.",
                "Defined RSVP-to-attendance conversion and Net Promoter Score (NPS) as key performance indicators.",
                "Led two flagship initiatives, each attracting 100+ attendees, using structured planning and stakeholder coordination.",
                "Evaluated outreach performance and adjusted engagement strategies based on participation data."
            ],
            tags: ["Stakeholder Research", "Figma", "MVP Prioritisation", "Event Management", "KPIs"]
        },

        
younity: {
    period: "JANUARY 2022 — FEBRUARY 2022",
    role: "Brand Associate",
    company: "Younity.in",
    description: "Worked as a Brand Associate, gaining exposure to brand communication, promotional activities and audience engagement.",
    contributions: [
        "Supported brand awareness and promotional initiatives to strengthen audience reach.",
        "Communicated brand offerings and value propositions to prospective audiences.",
        "Engaged with people to understand their interests, responses and expectations.",
        "Contributed to outreach activities and brand representation.",
        "Developed an understanding of customer engagement, communication and brand positioning."
    ],
    tags: [
        "Brand Communication",
        "Brand Awareness",
        "Audience Engagement",
        "Marketing",
        "Customer Interaction"
    ]
},


    };


    function displayExperience(experienceId) {

        const experience = experienceData[experienceId];

        if (!experience || !experienceDetails) return;

        experienceTabs.forEach(tab => {
            tab.classList.toggle(
                "active",
                tab.dataset.experience === experienceId
            );
        });

        experienceDetails.innerHTML = `
            <div class="experience-content">

                <span class="experience-period">
                    ${experience.period}
                </span>

                <h3>${experience.role}</h3>

                <h4>${experience.company}</h4>

                <p class="experience-description">
                    ${experience.description}
                </p>

                <h5>Key Contributions</h5>

                <ul>
                    ${experience.contributions.map(item =>
                        `<li>${item}</li>`
                    ).join("")}
                </ul>

                <div class="experience-tags">
                    ${experience.tags.map(tag =>
                        `<span>${tag}</span>`
                    ).join("")}
                </div>

            </div>
        `;
    }


    experienceTabs.forEach(tab => {

        tab.addEventListener("click", function () {

            const selectedExperience = this.dataset.experience;

            displayExperience(selectedExperience);

        });

    });

});

/* MOBILE EXPERIENCE — MOVE DETAILS UNDER SELECTED ROLE */

document.addEventListener("DOMContentLoaded", function () {

    const experienceLayout = document.querySelector(".experience-layout");
    const experienceTimeline = document.querySelector(".experience-timeline");
    const experienceDetails = document.getElementById("experienceDetails");
    const experienceTabs = document.querySelectorAll(".experience-tab");

    if (!experienceLayout || !experienceTimeline || !experienceDetails) {
        return;
    }

    function positionExperienceDetails(selectedTab) {

        if (window.innerWidth <= 900) {

            selectedTab.insertAdjacentElement(
                "afterend",
                experienceDetails
            );

        } else {

            experienceLayout.appendChild(experienceDetails);

        }
    }

    // Place the initial details beneath the first experience on mobile.
    const activeTab = document.querySelector(".experience-tab.active");

    if (activeTab) {
        positionExperienceDetails(activeTab);
    }

    // Move the details panel beneath whichever experience is selected.
    experienceTabs.forEach(tab => {

        tab.addEventListener("click", function () {

            positionExperienceDetails(this);

        });

    });

    // Restore the original two-column desktop arrangement.
    window.addEventListener("resize", function () {

        if (window.innerWidth > 900) {
            experienceLayout.appendChild(experienceDetails);
        } else {

            const selectedTab =
                document.querySelector(".experience-tab.active");

            if (selectedTab) {
                positionExperienceDetails(selectedTab);
            }

        }

    });

});

/* =====================================
   PRD CAROUSEL
===================================== */

document.addEventListener("DOMContentLoaded", () => {
    const viewport = document.getElementById("prdViewport");
    const track = document.getElementById("prdTrack");
    const prev = document.getElementById("prdPrev");
    const next = document.getElementById("prdNext");
    const page = document.getElementById("prdPageNumber");
    const progress = document.getElementById("prdProgressBar");

    if (!viewport || !track || !prev || !next || !page || !progress) {
        return;
    }

    const cards = [...track.querySelectorAll(".prd-card")];

    if (!cards.length) return;

    function cardsPerView() {
        return window.innerWidth <= 600 ? 1 : 2;
    }

    function updateCarousel() {
        const visible = cardsPerView();
        const maxScroll = viewport.scrollWidth - viewport.clientWidth;
        const scrollPosition = viewport.scrollLeft;

        const progressValue = maxScroll > 0
            ? scrollPosition / maxScroll
            : 0;

        const cardWidth = cards[0].getBoundingClientRect().width;
        const gap = parseFloat(getComputedStyle(track).gap) || 0;
        const step = cardWidth + gap;

        const firstIndex = Math.min(
            Math.round(scrollPosition / step),
            cards.length - 1
        );

        const first = firstIndex + 1;
        const last = Math.min(firstIndex + visible, cards.length);

        page.textContent =
            `${String(first).padStart(2, "0")}–${String(last).padStart(2, "0")} / ${String(cards.length).padStart(2, "0")}`;

        progress.style.width =
            `${Math.max(0, Math.min(100, progressValue * 100))}%`;

        prev.disabled = scrollPosition <= 2;
        next.disabled = scrollPosition >= maxScroll - 2;
    }

    function moveCards(direction) {
        const visible = cardsPerView();
        const cardWidth = cards[0].getBoundingClientRect().width;
        const gap = parseFloat(getComputedStyle(track).gap) || 0;

        viewport.scrollBy({
            left: direction * visible * (cardWidth + gap),
            behavior: "smooth"
        });
    }

    next.addEventListener("click", () => moveCards(1));
    prev.addEventListener("click", () => moveCards(-1));

    viewport.addEventListener("scroll", updateCarousel);
    window.addEventListener("resize", updateCarousel);

    updateCarousel();
});

/* =========================================
   PRODUCT METRICS DASHBOARD — LINE CHART
========================================= */


/* =========================================
   PRODUCT METRICS DASHBOARD
   All figures are illustrative scenarios.
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const periodFilter = document.getElementById("metricsPeriod");
    const chartContainer = document.getElementById("metricsLineChart");
    const barChartContainer = document.getElementById("metricsBarChart");

    if (!periodFilter || !chartContainer || !barChartContainer) {
        return;
    }

    // Illustrative data, not actual LinkedIn analytics.
    const dashboardData = {
        4: {
            exposed: 10000,
            adopted: 4000,
            attempts: 2000,
            accepted: 960,
            meaningful: 640,
            weekly: [30, 31, 33, 34]
        },
        12: {
            exposed: 30000,
            adopted: 12000,
            attempts: 6000,
            accepted: 2880,
            meaningful: 1920,
            weekly: [29, 30, 31, 32, 33, 32, 34, 35, 32, 33, 32, 31]
        }
    };

    const formatNumber = value =>
        value.toLocaleString("en-IN");

    const setText = (id, value) => {
        const element = document.getElementById(id);
        if (element) element.textContent = value;
    };

    function drawDashboard(data, period) {

        const adoptionRate = data.adopted / data.exposed * 100;
        const acceptanceRate = data.accepted / data.attempts * 100;
        const interactionRate = data.meaningful / data.accepted * 100;
        const meaningfulRate = data.meaningful / data.attempts * 100;

        // NORTH STAR AND KPI CARDS
        setText("northStarValue", meaningfulRate.toFixed(0) + "%");
        setText(
            "northStarDefinition",
            `${formatNumber(data.meaningful)} meaningful interactions from ${formatNumber(data.attempts)} eligible connection attempts.`
        );

        setText("adoptionValue", adoptionRate.toFixed(0) + "%");
        setText("adoptionDetail",
            `${formatNumber(data.adopted)} / ${formatNumber(data.exposed)} exposed users`);

        setText("acceptanceValue", acceptanceRate.toFixed(0) + "%");
        setText("acceptanceDetail",
            `${formatNumber(data.accepted)} / ${formatNumber(data.attempts)} requests`);

        setText("interactionRateValue", interactionRate.toFixed(1) + "%");
        setText("interactionRateDetail",
            `${formatNumber(data.meaningful)} / ${formatNumber(data.accepted)} accepted connections`);

        setText("interactionCountValue", formatNumber(data.meaningful));
        setText("interactionCountDetail", "Illustrative total");

        // CONVERSION FUNNEL
        const funnelStages = [
            ["funnelExposed", "funnelExposedBar", data.exposed],
            ["funnelAdopted", "funnelAdoptedBar", data.adopted],
            ["funnelAttempts", "funnelAttemptsBar", data.attempts],
            ["funnelAccepted", "funnelAcceptedBar", data.accepted],
            ["funnelMeaningful", "funnelMeaningfulBar", data.meaningful]
        ];

        funnelStages.forEach(([valueId, barId, value]) => {
            setText(valueId, formatNumber(value));

            const bar = document.getElementById(barId);
            if (bar) {
             if (bar) {
    bar.style.width = "100%";
    bar.style.height = (value / data.exposed * 100) + "%";
}
            }
        });

        // CONNECTION OUTCOMES DONUT
        const donutRate = acceptanceRate.toFixed(0);

        const donut = document.getElementById("connectionDonut");
        if (donut) {
            donut.style.setProperty("--accepted", donutRate + "%");
        }

        setText("donutPercentage", donutRate + "%");
        setText("donutAccepted", formatNumber(data.accepted));
        setText(
            "donutNotAccepted",
            formatNumber(data.attempts - data.accepted)
        );

        // AARRR FRAMEWORK
        setText("aarrrAcquisition", "100%");
        setText("aarrrActivation", adoptionRate.toFixed(0) + "%");
        setText("aarrrRetention", "Not yet measured");
        setText("aarrrReferral", "Not yet measured");
        setText("aarrrRevenue", "Not yet measured");

        // BAR CHART
       
        // INTERACTIVE VERTICAL BAR CHART
        const stages = [
            {
                label: "Exposed users",
                value: data.exposed,
                explanation: "Total eligible users who were exposed to the proposed Contextual Connect experience. This is the starting audience for measuring the journey."
            },
            {
                label: "Feature adopted",
                value: data.adopted,
                explanation: "Users who adopted the feature. Comparing this with exposed users helps evaluate initial feature adoption."
            },
            {
                label: "Connection attempts",
                value: data.attempts,
                explanation: "Users who proceeded to make a connection attempt. This helps assess whether feature adoption translates into action."
            },
            {
                label: "Accepted",
                value: data.accepted,
                explanation: "Connection requests accepted by recipients. This stage helps evaluate the quality and relevance of connection requests."
            },
            {
                label: "Meaningful interactions",
                value: data.meaningful,
                explanation: "Accepted connections that lead to a meaningful interaction. This is the outcome most closely aligned with the North Star Metric."
            }
        ];

        const maxValue = Math.max(...stages.map(stage => stage.value));

        barChartContainer.innerHTML = `
            <div class="metrics-column-chart">
                ${stages.map((stage, index) => {
                    const height = (stage.value / maxValue) * 100;

                    return `
                        <button type="button"
                            class="metrics-column-item ${index === 0 ? "selected" : ""}"
                            data-stage-index="${index}"
                            aria-pressed="${index === 0}"
                            aria-label="${stage.label}: ${formatNumber(stage.value)}">

                            <strong class="metrics-column-value">
                                ${formatNumber(stage.value)}
                            </strong>

                            <span class="metrics-column-track">
                                <span class="metrics-column-fill"
                                    style="height:${height}%"></span>
                            </span>

                            <span class="metrics-column-label">
                                ${stage.label}
                            </span>
                        </button>
                    `;
                }).join("")}
            </div>

            <div class="metrics-column-explanation" aria-live="polite">
                <strong>${stages[0].label}</strong>
                <p>${stages[0].explanation}</p>
            </div>
        `;

        const columnItems = barChartContainer.querySelectorAll(".metrics-column-item");
        const explanationPanel = barChartContainer.querySelector(".metrics-column-explanation");

        columnItems.forEach(button => {
            button.addEventListener("click", function() {
                const selectedIndex = Number(this.dataset.stageIndex);
                const selectedStage = stages[selectedIndex];

                columnItems.forEach(item => {
                    item.classList.remove("selected");
                    item.setAttribute("aria-pressed", "false");
                });

                this.classList.add("selected");
                this.setAttribute("aria-pressed", "true");

                explanationPanel.innerHTML = `
                    <strong>${selectedStage.label}</strong>
                    <p>${selectedStage.explanation}</p>
                `;
            });
        });

        // LINE CHART
        drawMetricsLineChart(data.weekly, period);
    }

    function drawMetricsLineChart(values, period) {

        const width = 600;
        const height = 210;
        const left = 42;
        const right = 15;
        const top = 20;
        const bottom = 38;

        const chartWidth = width - left - right;
        const chartHeight = height - top - bottom;

        const minValue = 20;
        const maxValue = 40;

        const points = values.map((value, index) => ({
            x: left + (index / (values.length - 1)) * chartWidth,
            y: top + ((maxValue - value) / (maxValue - minValue)) * chartHeight,
            value
        }));

        const linePath = points.map((point, index) =>
            `${index === 0 ? "M" : "L"} ${point.x} ${point.y}`
        ).join(" ");

        const areaPath = `
            ${linePath}
            L ${points[points.length - 1].x} ${height - bottom}
            L ${points[0].x} ${height - bottom}
            Z
        `;

        const gridLines = [20, 25, 30, 35, 40].map(value => {
            const y = top + ((maxValue - value) / (maxValue - minValue)) * chartHeight;

            return `
                <line x1="${left}" y1="${y}"
                      x2="${width - right}" y2="${y}"
                      stroke="#403A4B" stroke-dasharray="4 5" />
                <text x="${left - 10}" y="${y + 4}"
                      text-anchor="end" fill="#918A9D"
                      font-size="10">${value}%</text>
            `;
        }).join("");

        const circles = points.map(point => `
            <circle cx="${point.x}" cy="${point.y}" r="4"
                    fill="#D0A8FF" stroke="#211E2B" stroke-width="2">
                <title>${point.value}%</title>
            </circle>
        `).join("");

        const labels = points.map((point, index) => {
            const shouldShow =
                values.length <= 4 ||
                index % 2 === 0 ||
                index === values.length - 1;

            if (!shouldShow) return "";

            return `
                <text x="${point.x}" y="${height - 12}"
                      text-anchor="middle" fill="#918A9D"
                      font-size="10">W${index + 1}</text>
            `;
        }).join("");

        chartContainer.innerHTML = `
            <svg viewBox="0 0 ${width} ${height}"
                 width="100%" role="img"
                 aria-label="Illustrative weekly meaningful connection rate">

                <defs>
                    <linearGradient id="metricsAreaGradient"
                                    x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stop-color="#AB68FF"
                              stop-opacity="0.30" />
                        <stop offset="100%" stop-color="#AB68FF"
                              stop-opacity="0" />
                    </linearGradient>
                </defs>

                ${gridLines}

                <path d="${areaPath}"
                      fill="url(#metricsAreaGradient)" />

                <path d="${linePath}" fill="none"
                      stroke="#B77BFF" stroke-width="3"
                      stroke-linecap="round"
                      stroke-linejoin="round" />

                ${circles}
                ${labels}
            </svg>
        `;

        const chartNote =
            chartContainer.parentElement.querySelector(".chart-note");

        if (chartNote) {
            chartNote.textContent =
                `Illustrative ${period}-week scenario. Weekly values are examples, not measured results.`;
        }
    }

    // Initial dashboard rendering
    function updateDashboard() {
        const selectedPeriod = periodFilter.value;
        const data = dashboardData[selectedPeriod];

        if (!data) return;

        drawDashboard(data, selectedPeriod);
    }

    updateDashboard();

    // Update all dashboard components when the period changes.
    periodFilter.addEventListener("change", updateDashboard);

});

/* SCROLL-TRIGGERED DASHBOARD ANIMATION */
document.addEventListener("DOMContentLoaded", function () {
    const dashboard = document.querySelector("#metrics-dashboard");

    if (!dashboard) return;

    let animationStarted = false;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting && !animationStarted) {
                animationStarted = true;
                dashboard.classList.add("dashboard-visible");
                observer.disconnect();
            }
        });
    }, {
        threshold: 0.2
    });

    observer.observe(dashboard);
});

/* REPEATING DASHBOARD NUMBER ANIMATIONS */
document.addEventListener("DOMContentLoaded", function () {

    const dashboard = document.getElementById("metrics-dashboard");
    const periodFilter = document.getElementById("metricsPeriod");

    if (!dashboard) return;

    const numberIds = [
        "northStarValue",
        "adoptionValue",
        "acceptanceValue",
        "interactionRateValue",
        "interactionCountValue",
        "funnelExposed",
        "funnelAdopted",
        "funnelAttempts",
        "funnelAccepted",
        "funnelMeaningful",
        "donutPercentage",
        "donutAccepted",
        "donutNotAccepted",
        "aarrrAcquisition",
        "aarrrActivation"
    ];

    let dashboardIsVisible = false;
    let animationFrames = [];

    function getCounters() {
        return numberIds
            .map(id => document.getElementById(id))
            .filter(element =>
                element &&
                /^\d/.test(element.textContent.trim())
            )
            .map(element => {
                const original = element.textContent.trim();

                return {
                    element,
                    original,
                    number: parseFloat(original.replace(/,/g, "")),
                    suffix: original.replace(/^[\d,.]+/, ""),
                    decimal: original.includes(".")
                };
            });
    }

    function stopAnimations() {
        animationFrames.forEach(frame => cancelAnimationFrame(frame));
        animationFrames = [];
    }

    function resetCounters() {
        stopAnimations();

        getCounters().forEach(item => {
            item.element.textContent = "0" + item.suffix;
        });
    }

    function animateCounters() {
        stopAnimations();

        const counters = getCounters();

        counters.forEach(item => {
            item.element.textContent = "0" + item.suffix;

            const duration = 1000;
            const startTime = performance.now();

            function update(currentTime) {
                const progress = Math.min(
                    (currentTime - startTime) / duration,
                    1
                );

                const eased = 1 - Math.pow(1 - progress, 3);
                const current = item.number * eased;

                const formatted = item.decimal
                    ? current.toFixed(1)
                    : Math.round(current).toLocaleString("en-IN");

                item.element.textContent =
                    progress === 1
                        ? item.original
                        : formatted + item.suffix;

                if (progress < 1) {
                    const frame = requestAnimationFrame(update);
                    animationFrames.push(frame);
                }
            }

            const frame = requestAnimationFrame(update);
            animationFrames.push(frame);
        });
    }

    // Repeat animation whenever the dashboard enters or leaves view.
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {

            if (entry.isIntersecting) {
                dashboardIsVisible = true;
                animateCounters();
            } else {
                dashboardIsVisible = false;
                resetCounters();
            }

        });
    }, {
        threshold: 0.2
    });

    observer.observe(dashboard);

    // Restart counters whenever the date filter changes.
    if (periodFilter) {
        periodFilter.addEventListener("change", function () {

            if (dashboardIsVisible) {
                requestAnimationFrame(animateCounters);
            }

        });
    }

});

