/* ================= USER ================= */

const student = {
    name: "Shikha",
    email: "student@gmail.com",
    password: "123456",
    branch: "CSE",
    cgpa: 8.1,
    skills: [
        "HTML",
        "CSS",
        "JavaScript",
        "Python",
        "SQL"
    ]
};


/* ================= JOB DATA ================= */

const jobs = [

    {
        id: 1,
        company: "TCS",
        role: "Software Engineer",
        package: 7.2,
        location: "Pune",
        cgpa: 6.5,
        branch: ["CSE", "IT", "ECE"],
        skills: ["JavaScript", "SQL"]
    },

    {
        id: 2,
        company: "Infosys",
        role: "Systems Engineer",
        package: 6.5,
        location: "Bengaluru",
        cgpa: 6.0,
        branch: ["CSE", "IT", "ECE"],
        skills: ["Python", "SQL"]
    },

    {
        id: 3,
        company: "Accenture",
        role: "Associate Software Engineer",
        package: 7.8,
        location: "Hyderabad",
        cgpa: 7.0,
        branch: ["CSE", "IT"],
        skills: ["JavaScript", "React"]
    },

    {
        id: 4,
        company: "Deloitte",
        role: "Data Analyst",
        package: 8.5,
        location: "Gurugram",
        cgpa: 7.0,
        branch: ["CSE", "IT"],
        skills: ["Python", "Excel"]
    },

    {
        id: 5,
        company: "Wipro",
        role: "Project Engineer",
        package: 5.5,
        location: "Pune",
        cgpa: 6.0,
        branch: ["CSE", "IT", "ECE"],
        skills: ["C++", "SQL"]
    },

    {
        id: 6,
        company: "Microsoft",
        role: "Software Engineer",
        package: 12,
        location: "Remote",
        cgpa: 8.0,
        branch: ["CSE", "IT"],
        skills: ["JavaScript", "DSA"]
    }

];


/* ================= APPLICATIONS ================= */

let applications =
    JSON.parse(
        localStorage.getItem("applications")
    ) || [];


/* ================= LOGIN ================= */

document
    .getElementById("loginForm")
    .addEventListener("submit", function(e) {

        e.preventDefault();

        const email =
            document.getElementById("email").value;

        const password =
            document.getElementById("password").value;


        if (
            email === student.email &&
            password === student.password
        ) {

            document
                .getElementById("loginPage")
                .classList.add("hidden");

            document
                .getElementById("mainApp")
                .classList.remove("hidden");

            loadDashboard();

        } else {

            alert(
                "Invalid Login!\n\n" +
                "Email: student@gmail.com\n" +
                "Password: 123456"
            );

        }

    });


/* ================= PAGE NAVIGATION ================= */

function showPage(page) {

    document
        .querySelectorAll(".page")
        .forEach(function(section) {

            section.classList.add("hidden");

        });


    document
        .getElementById(page)
        .classList.remove("hidden");


    const titles = {

        dashboard: "Dashboard",

        jobs: "Job Opportunities",

        applications: "My Applications",

        aptitude: "Aptitude Test",

        profile: "Student Profile"

    };


    document
        .getElementById("pageTitle")
        .innerText = titles[page];


    if (page === "jobs") {

        displayJobs();

    }


    if (page === "applications") {

        displayApplications();

    }


    if (page === "aptitude") {

        loadQuiz();

    }

}


/* ================= ELIGIBILITY ================= */

function checkEligibility(job) {

    const branchEligible =
        job.branch.includes(student.branch);

    const cgpaEligible =
        student.cgpa >= job.cgpa;


    const skillMatch =
        job.skills.some(
            skill =>
                student.skills.includes(skill)
        );


    return (
        branchEligible &&
        cgpaEligible &&
        skillMatch
    );

}


/* ================= DISPLAY JOBS ================= */

function displayJobs() {

    const container =
        document.getElementById("jobList");


    const search =
        document
            .getElementById("searchJob")
            .value
            .toLowerCase();


    const location =
        document
            .getElementById("locationFilter")
            .value;


    const filter =
        document
            .getElementById("eligibilityFilter")
            .value;


    let filteredJobs =
        jobs.filter(function(job) {

            const matchSearch =

                job.company
                    .toLowerCase()
                    .includes(search)

                ||

                job.role
                    .toLowerCase()
                    .includes(search);


            const matchLocation =

                location === ""
                ||
                job.location === location;


            const eligible =
                checkEligibility(job);


            const matchEligibility =

                filter !== "eligible"
                ||
                eligible;


            return (
                matchSearch &&
                matchLocation &&
                matchEligibility
            );

        });


    container.innerHTML = "";


    filteredJobs.forEach(function(job) {

        const eligible =
            checkEligibility(job);


        const alreadyApplied =
            applications.some(
                app => app.jobId === job.id
            );


        const card =
            document.createElement("div");


        card.className =
            "job-card";


        card.innerHTML = `

            <span class="company">
                ${job.company}
            </span>

            <h3>
                ${job.role}
            </h3>

            <p>
                📍 ${job.location}
            </p>

            <p>
                💰 ₹${job.package} LPA
            </p>

            <p>
                🎓 CGPA: ${job.cgpa}+
            </p>

            <p>
                🛠 ${job.skills.join(", ")}
            </p>

            <span class="
                badge
                ${eligible
                    ? "eligible"
                    : "not-eligible"}
            ">

                ${eligible
                    ? "✓ Eligible"
                    : "✕ Not Eligible"}

            </span>


            <button
                class="apply-btn"
                onclick="applyJob(${job.id})"
                ${!eligible || alreadyApplied
                    ? "disabled"
                    : ""}
            >

                ${
                    alreadyApplied
                    ? "Already Applied"
                    : eligible
                    ? "Apply Now"
                    : "Not Eligible"
                }

            </button>

        `;


        container.appendChild(card);

    });

}


/* ================= APPLY JOB ================= */

function applyJob(jobId) {

    const job =
        jobs.find(
            j => j.id === jobId
        );


    if (!checkEligibility(job)) {

        showToast(
            "You are not eligible for this job."
        );

        return;

    }


    if (
        applications.some(
            app => app.jobId === jobId
        )
    ) {

        showToast(
            "You have already applied."
        );

        return;

    }


    applications.push({

        jobId: job.id,

        company: job.company,

        role: job.role,

        package: job.package,

        date:
            new Date()
                .toLocaleDateString(),

        status: "Applied"

    });


    localStorage.setItem(
        "applications",
        JSON.stringify(applications)
    );


    showToast(
        "Application submitted successfully! ✓"
    );


    displayJobs();

    updateDashboard();

}


/* ================= APPLICATIONS ================= */

function displayApplications() {

    const table =
        document
            .getElementById(
                "applicationTable"
            );


    table.innerHTML = "";


    if (applications.length === 0) {

        table.innerHTML = `

            <tr>

                <td colspan="5">
                    No applications yet.
                </td>

            </tr>

        `;

        return;

    }


    applications.forEach(function(app) {

        const row =
            document.createElement("tr");


        row.innerHTML = `

            <td>
                ${app.company}
            </td>

            <td>
                ${app.role}
            </td>

            <td>
                ₹${app.package} LPA
            </td>

            <td>
                ${app.date}
            </td>

            <td>

                <span class="status">
                    ${app.status}
                </span>

            </td>

        `;


        table.appendChild(row);

    });

}


/* ================= DASHBOARD ================= */

function updateDashboard() {

    const eligibleJobs =
        jobs.filter(
            job =>
                checkEligibility(job)
        ).length;


    const shortlisted =
        applications.filter(
            app =>
                app.status ===
                "Shortlisted"
        ).length;


    const selected =
        applications.filter(
            app =>
                app.status ===
                "Selected"
        ).length;


    document
        .getElementById("eligibleCount")
        .innerText =
        eligibleJobs;


    document
        .getElementById("applicationCount")
        .innerText =
        applications.length;


    document
        .getElementById("shortlistedCount")
        .innerText =
        shortlisted;


    document
        .getElementById("selectedCount")
        .innerText =
        selected;


    const progress =
        Math.min(
            applications.length * 20,
            100
        );


    document
        .getElementById(
            "progressBar"
        )
        .style.width =
        progress + "%";


    document
        .getElementById(
            "progressText"
        )
        .innerText =
        progress + "%";

}


/* ================= DASHBOARD LOAD ================= */

function loadDashboard() {

    updateDashboard();

    displayRecommendedJobs();

}


/* ================= RECOMMENDED JOBS ================= */

function displayRecommendedJobs() {

    const container =
        document
            .getElementById(
                "recommendedJobs"
            );


    container.innerHTML = "";


    jobs
        .filter(
            job =>
                checkEligibility(job)
        )
        .slice(0, 3)
        .forEach(function(job) {

            const card =
                document.createElement("div");


            card.className =
                "job-card";


            card.innerHTML = `

                <span class="company">
                    ${job.company}
                </span>

                <h3>
                    ${job.role}
                </h3>

                <p>
                    💰 ₹${job.package} LPA
                </p>

                <p>
                    📍 ${job.location}
                </p>

                <button
                    class="apply-btn"
                    onclick="showPage('jobs')"
                >
                    View Job
                </button>

            `;


            container.appendChild(card);

        });

}


/* ================= QUIZ ================= */

const questions = [

    {
        question:
            "Which data structure follows FIFO?",

        options:
            [
                "Stack",
                "Queue",
                "Tree",
                "Graph"
            ],

        answer: 1
    },


    {
        question:
            "What does HTML stand for?",

        options:
            [
                "Hyper Text Markup Language",
                "High Text Machine Language",
                "Hyper Tool Multi Language",
                "None"
            ],

        answer: 0
    },


    {
        question:
            "Which keyword creates a constant in JavaScript?",

        options:
            [
                "var",
                "let",
                "const",
                "static"
            ],

        answer: 2
    },


    {
        question:
            "What is 15 × 8?",

        options:
            [
                "100",
                "110",
                "120",
                "130"
            ],

        answer: 2
    },


    {
        question:
            "Which language is used for styling web pages?",

        options:
            [
                "HTML",
                "CSS",
                "SQL",
                "Python"
            ],

        answer: 1
    }

];


let timerInterval;

let timeLeft = 60;


/* ================= LOAD QUIZ ================= */

function loadQuiz() {

    clearInterval(timerInterval);

    timeLeft = 60;


    document
        .getElementById("timer")
        .innerText =
        "01:00";


    const container =
        document
            .getElementById(
                "quizContainer"
            );


    container.innerHTML = "";


    questions.forEach(
        function(q, index) {

            const div =
                document.createElement(
                    "div"
                );


            div.className =
                "question";


            let options = "";


            q.options.forEach(
                function(option, i) {

                    options += `

                        <label class="option">

                            <input
                                type="radio"
                                name="question${index}"
                                value="${i}"
                            >

                            ${option}

                        </label>

                    `;

                }
            );


            div.innerHTML = `

                <h3>
                    ${index + 1}.
                    ${q.question}
                </h3>

                ${options}

            `;


            container.appendChild(div);

        }
    );


    timerInterval =
        setInterval(
            updateTimer,
            1000
        );

}


/* ================= TIMER ================= */

function updateTimer() {

    timeLeft--;


    let seconds =
        String(timeLeft)
            .padStart(2, "0");


    document
        .getElementById("timer")
        .innerText =
        "00:" + seconds;


    if (timeLeft <= 0) {

        clearInterval(
            timerInterval
        );

        submitQuiz();

    }

}


/* ================= SUBMIT QUIZ ================= */

function submitQuiz() {

    clearInterval(
        timerInterval
    );


    let score = 0;


    questions.forEach(
        function(q, index) {

            const selected =
                document.querySelector(
                    `input[name="question${index}"]:checked`
                );


            if (
                selected &&
                Number(selected.value)
                === q.answer
            ) {

                score++;

            }

        }
    );


    const percentage =
        Math.round(
            (score /
                questions.length)
            * 100
        );


    document
        .getElementById(
            "quizContainer"
        )
        .innerHTML = `

            <div class="profile-card">

                <h2>
                    Test Completed 🎉
                </h2>

                <h1>
                    ${score}/${questions.length}
                </h1>

                <p>
                    Percentage:
                    ${percentage}%
                </p>

                <br>

                <button
                    class="primary-btn"
                    onclick="loadQuiz()"
                >
                    Try Again
                </button>

            </div>

        `;

}


/* ================= DARK MODE ================= */

function toggleDarkMode() {

    document
        .body
        .classList
        .toggle("dark");

}


/* ================= TOAST ================= */

function showToast(message) {

    const toast =
        document.getElementById(
            "toast"
        );


    toast.innerText =
        message;


    toast.style.display =
        "block";


    setTimeout(
        function() {

            toast.style.display =
                "none";

        },
        2500
    );

}


/* ================= LOGOUT ================= */

function logout() {

    document
        .getElementById(
            "mainApp"
        )
        .classList
        .add("hidden");


    document
        .getElementById(
            "loginPage"
        )
        .classList
        .remove("hidden");

}