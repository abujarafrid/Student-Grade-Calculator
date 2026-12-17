
function calculateGrade() {

    // Get marks from input
    let marks = Number(document.getElementById("marks").value);

    let grade;
    let result;

    // Check empty and invalid marks
    if (document.getElementById("marks").value === "") {
        document.getElementById("result").innerHTML =
            "Please enter your marks!";
        return;
    }

    if (marks < 0 || marks > 100) {
        document.getElementById("result").innerHTML =
            "Invalid Marks! Enter 0-100.";
        return;
    }

    // Calculate Grade
    if (marks >= 90) {
        grade = "A+";
        result = "Pass";
    }
    else if (marks >= 80) {
        grade = "A";
        result = "Pass";
    }
    else if (marks >= 70) {
        grade = "B";
        result = "Pass";
    }
    else if (marks >= 60) {
        grade = "C";
        result = "Pass";
    }
    else if (marks >= 50) {
        grade = "D";
        result = "Pass";
    }
    else {
        grade = "F";
        result = "Fail";
    }

    // Display Result
    document.getElementById("result").innerHTML =
        "Grade: " + grade + "<br>Result: " + result;
}

