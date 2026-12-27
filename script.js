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
const heading = document.getElementById("heroHeading");

heading.textContent = "Hello, I'm Anunay!";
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