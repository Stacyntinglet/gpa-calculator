// GPA CALCULATOR
// Get HTML elements
const generateCoursesBtn = document.getElementById("generateCourses");
const calculateBtn = document.getElementById("calculateBtn");
const resetBtn = document.getElementById("resetBtn");

const coursesContainer = document.getElementById("coursesContainer");
const resultsTableBody = document.querySelector("#resultsTable tbody");

generateCoursesBtn.addEventListener("click", function () {

    const numberOfCourses = parseInt(
        document.getElementById("numCourses").value
    );

    if (!numberOfCourses || numberOfCourses < 1) {
        alert("Please enter a valid number of courses.");
        return;
    }

    coursesContainer.innerHTML = "";

    for (let i = 1; i <= numberOfCourses; i++) {

        const courseDiv = document.createElement("div");

        courseDiv.className = "course-input";

        courseDiv.innerHTML = `
            <h3>Course ${i}</h3>

            <div class="form-group">
                <label>Course Name</label>
                <input
                    type="text"
                    class="course-name"
                    placeholder="e.g. Computer Networks"
                >
            </div>

            <div class="form-group">
                <label>CA Mark</label>
                <input
                    type="number"
                    class="ca-mark"
                    min="0"
                    max="30"
                    step="0.01"
                    placeholder="0 - 30"
                >
            </div>

            <div class="form-group">
                <label>Exam Mark</label>
                <input
                    type="number"
                    class="exam-mark"
                    min="0"
                    max="70"
                    step="0.01"
                    placeholder="0 - 70"
                >
            </div>

            <div class="form-group">
                <label>Credit Value</label>
                <input
                    type="number"
                    class="credit"
                    min="1"
                    step="1"
                    placeholder="e.g. 3"
                >
            </div>
        `;

        coursesContainer.appendChild(courseDiv);
    }
});

// GET GRADE

function getGrade(score) {

    // 48 and 49 are rounded to 50
    if (score === 48 || score === 49) {
        score = 50;
    }

    if (score >= 80) {
        return {
            grade: "A",
            point: 4.0
        };
    }

    if (score >= 70) {
        return {
            grade: "B+",
            point: 3.5
        };
    }

    if (score >= 60) {
        return {
            grade: "B",
            point: 3.0
        };
    }

    if (score >= 55) {
        return {
            grade: "C+",
            point: 2.5
        };
    }

    if (score >= 50) {
        return {
            grade: "C",
            point: 2.0
        };
    }

    if (score >= 45) {
        return {
            grade: "D+",
            point: 1.5
        };
    }

    if (score >= 40) {
        return {
            grade: "D",
            point: 1.0
        };
    }

    return {
        grade: "F",
        point: 0.0
    };
}

calculateBtn.addEventListener("click", function () {

    const courseNames = document.querySelectorAll(".course-name");
    const caMarks = document.querySelectorAll(".ca-mark");
    const examMarks = document.querySelectorAll(".exam-mark");
    const credits = document.querySelectorAll(".credit");

    if (courseNames.length === 0) {
        alert("Please generate the course fields first.");
        return;
    }

    resultsTableBody.innerHTML = "";

    let totalCredits = 0;
    let totalGradePoints = 0;
    let totalScores = 0;

    for (let i = 0; i < courseNames.length; i++) {

        const courseName = courseNames[i].value.trim();

        const ca = parseFloat(caMarks[i].value);
        const exam = parseFloat(examMarks[i].value);
        const credit = parseFloat(credits[i].value);

        // Validate inputs
        if (
            courseName === "" ||
            isNaN(ca) ||
            isNaN(exam) ||
            isNaN(credit)
        ) {
            alert(`Please complete all fields for Course ${i + 1}.`);
            return;
        }

        if (ca < 0 || ca > 30) {
            alert(`CA mark for Course ${i + 1} must be between 0 and 30.`);
            return;
        }

        if (exam < 0 || exam > 70) {
            alert(`Exam mark for Course ${i + 1} must be between 0 and 70.`);
            return;
        }

        if (credit <= 0) {
            alert(`Credit value for Course ${i + 1} must be greater than 0.`);
            return;
        }

        let finalScore = ca + exam;

        // Round 48 and 49 up to 50
        if (finalScore === 48 || finalScore === 49) {
            finalScore = 50;
        }

        // Get grade
        const result = getGrade(finalScore);

        const grade = result.grade;
        const gradePoint = result.point;

        // Calculate total points
        const totalPoints = gradePoint * credit;

        // Add to totals
        totalCredits += credit;
        totalGradePoints += totalPoints;
        totalScores += finalScore;

        // ADD RESULT TO TABLE

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${courseName}</td>
            <td>${ca.toFixed(2)}</td>
            <td>${exam.toFixed(2)}</td>
            <td><strong>${finalScore.toFixed(2)}</strong></td>
            <td>${credit}</td>
            <td><strong>${grade}</strong></td>
            <td>${gradePoint.toFixed(1)}</td>
            <td>${totalPoints.toFixed(2)}</td>
        `;

        resultsTableBody.appendChild(row);
    }

    // CALCULATE SUMMARY

    const numberOfCourses = courseNames.length;

    const averageScore = totalScores / numberOfCourses;

    const gpa = totalCredits > 0
        ? totalGradePoints / totalCredits
        : 0;

    document.getElementById("totalCredits").textContent =
        totalCredits.toFixed(1);

    document.getElementById("totalGradePoints").textContent =
        totalGradePoints.toFixed(2);

    document.getElementById("averageScore").textContent =
        averageScore.toFixed(2);

    document.getElementById("gpa").textContent =
        gpa.toFixed(2);


    let performance = "";

    if (gpa >= 3.5) {
        performance = "Excellent";
    }
    else if (gpa >= 3.0) {
        performance = "Very Good";
    }
    else if (gpa >= 2.5) {
        performance = "Good";
    }
    else if (gpa >= 2.0) {
        performance = "Satisfactory";
    }
    else if (gpa >= 1.0) {
        performance = "Pass";
    }
    else {
        performance = "Fail";
    }

    document.getElementById("performance").textContent = performance;
});

// ==========================================
// RESET
// ==========================================

resetBtn.addEventListener("click", function () {

    document.getElementById("studentName").value = "";
    document.getElementById("numCourses").value = "";

    coursesContainer.innerHTML = "";
    resultsTableBody.innerHTML = "";

    document.getElementById("totalCredits").textContent = "0";
    document.getElementById("totalGradePoints").textContent = "0";
    document.getElementById("averageScore").textContent = "0";
    document.getElementById("gpa").textContent = "0.00";
    document.getElementById("performance").textContent = "-";
});