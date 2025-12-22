function analyzeNumber() {
    let num = Number(document.getElementById("num").value);
    let result = document.getElementById("result");

    if (isNaN(num)) {
        result.innerHTML = "Please enter a valid number";
        result.className = "result info";
        return;
    }

    let sign = (num > 0) ? "Positive" : (num < 0) ? "Negative" : "Zero";
    let evenOdd = (num % 2 === 0) ? "Even" : "Odd";

    result.innerHTML = `${sign} & ${evenOdd}`;
    result.className = "result info";
}

function checkAge() {
    let age = Number(document.getElementById("age").value);
    let result = document.getElementById("result");
    if (document.getElementById("age").value === "") {
        result.innerHTML = "Please enter age";
        result.className = "result info";
        return;
    }

    if (age < 0 || isNaN(age)) {
        result.innerHTML = "Invalid Age";
        result.className = "result info";
    }
    else if (age < 18) {
        result.innerHTML = "Not Eligible";
        result.className = "result fail";
    }
    else if (age < 60) {
        result.innerHTML = "Eligible";
        result.className = "result pass";
    }
    else {
        result.innerHTML = "Senior Citizen";
        result.className = "result pass";
    }
}

function checkMarks() {
    let marks = Number(document.getElementById("marks").value);
    let result = document.getElementById("result");

    if (marks < 0 || marks > 100 || isNaN(marks)) {
        result.innerHTML = "Invalid Marks";
        result.className = "result info";
    }
    else if (marks >= 95) {
        result.innerHTML = "Grade A++ (Pass)";
        result.className = "result pass";
    }
    else if (marks >= 90) {
        result.innerHTML = "Grade A+ (Pass)";
        result.className = "result pass";
    }
    else if (marks >= 85) {
        result.innerHTML = "Grade A (Pass)";
        result.className = "result pass";
    }
    else if (marks >= 80) {
        result.innerHTML = "Grade B++ (Pass)";
        result.className = "result pass";
    }
    else if (marks >= 75) {
        result.innerHTML = "Grade B+ (Pass)";
        result.className = "result pass";
    }
    else if (marks >= 70) {
        result.innerHTML = "Grade B (Pass)";
        result.className = "result pass";
    }
    else if (marks >= 60) {
        result.innerHTML = "Grade C (Pass)";
        result.className = "result pass";
    }
    else if (marks >= 50) {
        result.innerHTML = "Grade D (Pass)";
        result.className = "result pass";
    }
    else if (marks >= 40) {
        result.innerHTML = "Grade E (Pass)";
        result.className = "result pass";
    }
    else {
        result.innerHTML = "Grade F (Fail)";
        result.className = "result fail";
    }
}

function calculate() {
    let a = Number(document.getElementById("num1").value);
    let b = Number(document.getElementById("num2").value);
    let op = document.getElementById("op").value;
    let result = document.getElementById("result");

    if (isNaN(a) || isNaN(b)) {
        result.innerHTML = "Invalid numbers";
        result.className = "result info";
        return;
    }

    let res;

    if (op === "+") res = a + b;
    else if (op === "-") res = a - b;
    else if (op === "*") res = a * b;
    else if (op === "/") {
        if (b === 0) {
            result.innerHTML = "Cannot divide by zero";
            result.className = "result fail";
            return;
        }
        res = a / b;
    }
    else {
        result.innerHTML = "Invalid operator";
        result.className = "result info";
        return;
    }

    result.innerHTML = "Result: " + res;
    result.className = "result pass";
}
