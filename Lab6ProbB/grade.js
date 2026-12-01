// Errors found (original line numbers):
// Error 1  (grade.html, Line 9):  onsubmit="checkMark()" -> "return checkMark()", otherwise the return value is ignored and the form submits.
// Error 2  (grade.html, Line 17): showtable() -> showTable() (JavaScript is case-sensitive).
// Error 3  (grade.html, Line 19): grades.js -> grade.js (wrong file name).
// Error 4  (grade.js, Line 5):    name = "" is assignment; use name === "".
// Error 5  (grade.js, Line 9):    isNan -> isNaN.
// Error 6  (grade.js, Line 14):   mark < 0 && mark > 100 can never be true; use ||.
// Error 7  (grade.js, Line 28):   getElementByID -> getElementById.
// Error 8  (grade.js, Line 30):   style.colour -> style.color.
// Error 9  (grade.js, Line 31):   return true reloads the page and the result disappears; return false.
// Error 10 (grade.js, Line 34):   function showTable() was fine, but the HTML called showtable() (see Error 2).
// Error 11 (grade.js, Line 38):   loop starts at i = 1, so grade "A" is missing; start at i = 0.
// Error 12 (grade.js, Line 42):   innerHtml -> innerHTML.

function checkMark() {
  let name = document.forms["gradeForm"]["name"].value.trim();
  let mark = document.forms["gradeForm"]["mark"].value.trim();

  if (name === "") {
    alert("Name must be filled out.");
    return false;
  }
  // NEW: empty mark check (isNaN("") is false, so it must be tested first)
  if (mark === "") {
    alert("Mark field cannot be empty.");
    return false;
  }
  if (isNaN(mark)) {
    alert("Please enter a valid numeric value.");
    return false;
  }
  mark = parseInt(mark);
  if (mark < 0 || mark > 100) {
    alert("Mark must be between 0 and 100.");
    return false;
  }
  let grade;
  if (mark >= 80) {
    grade = "A";
  } else if (mark >= 65) {
    grade = "B";
  } else if (mark >= 50) {
    grade = "C";
  } else {
    grade = "F";
  }
  let result = document.getElementById("result");
  result.innerHTML = name + " got grade " + grade;
  // NEW: colour depends on grade
  if (grade === "A" || grade === "B") result.style.color = "green";
  else if (grade === "C") result.style.color = "orange";
  else result.style.color = "red";
  // NEW: date and time of checking
  document.getElementById("checked").innerHTML = "Checked on: " + new Date();
  return false; // stay on the page
}

// NEW: put a random whole number 0-100 into the mark field
function randomMark() {
  document.getElementById("mark").value = Math.floor(Math.random() * 101);
}

function showTable() {
  let grades = ["A", "B", "C", "F"];
  let ranges = ["80-100", "65-79", "50-64", "0-49"];
  let tableHTML = "<table><tr><th>Grade</th><th>Mark range</th></tr>";
  for (let i = 0; i < grades.length; i++) {
    tableHTML += "<tr><td>" + grades[i] + "</td><td>" + ranges[i] + "</td></tr>";
  }
  tableHTML += "</table>";
  document.getElementById("tableContainer").innerHTML = tableHTML;
}