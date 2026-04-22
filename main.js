//=======================================
//Student Learning Simulator
//=======================================

const NUMBER_OF_STUDENTS = 3; // number of students to be entered
const MIN_GRADE = 50; // lower bound for random grade generation
const MAX_GRADE = 100; // upper bound for random grade generation


// array of student objects to be build
const students = [];

// Enter students data
for(let studentNumber = 1; studentNumber <= NUMBER_OF_STUDENTS; studentNumber++) {
    console.log(`\n---Collecting Data of Student #${studentNumber}---`);

    // enter student name
    let validatedName = "";

    while(true) {
        const rawName = prompt("Enter Student Name:");
        // ?? : use "" as default value if rawName is null or cancel is pressed
        const cleanedName = (rawName ?? "").trim();

        if(cleanedName === "") {
            alert("Name cannot be empty. Please enter a valid name");
            continue;
        }

        const namePattern = /^[a-zA-Z\s]+$/; // regex pattern to allow only letters and spaces
        if(!namePattern.test(cleanedName)) {
            alert("Name must contain only letters and spaces. Please enter a valid name");
            continue;
        }

        // if we reached this point, it means the name is valid
        validatedName = cleanedName;
        break;
    }

    // enter student age
    let validatedAge = 0;

    while(true) {
        const rowAge = prompt("Enter Student Age (5-18):");
        // || : use "" when rawAge is falsy(null, empty string)
        const cleanedAge = (rowAge || "").trim();

        if (cleanedAge === "") {
            alert("Age cannot be empty. Please enter a valid age");
            continue;
        }

        const parsedAge = Number(cleanedAge); // explicit type conversion from string to number
        if(isNaN(parsedAge)) {
            alert("Age must be a number. Please enter a valid age");
            continue;
        }

        if(!Number.isInteger(parsedAge)) {
            alert("Age must be a whole number. Please enter a valid age");
            continue;
        }

        if(parsedAge < 5 || parsedAge > 18) {
            alert("Age must be between 5 and 18. Please enter a valid age");
            continue;
        }

        validatedAge = parsedAge;
        break;
    }

    // enter student status(active/inactive)
    let validatedIsActive = false;

    while(true) {
        const rawActive = prompt("Is the student active? (yes/no):");
        const cleanedActive = (rawActive ?? "").trim().toLowerCase();

        if(cleanedActive !== "yes" && cleanedActive !== "no") {
            alert("Please enter 'yes' or 'no'.");
            continue;
        }

        validatedIsActive = cleanedActive === "yes" ? true : false;
        break;
    }

    // enter 3 grades for the student
    const inputGrades = [];
    let gradeIndex = 1;

    while(gradeIndex <= 3) {
        const rawGrade = prompt(`Enter grade ${gradeIndex} of 3 (0 - 100):`);
        const cleanedGrade = (rawGrade ?? "").trim();

        if(cleanedGrade === "") {
            alert("Grade cannot be empty. Please enter a valid grade");
            continue;
        }

        const parsedGrade = parseFloat(cleanedGrade); // explicit type conversion from string to number (float)

        if(isNaN(parsedGrade)) {
            alert("Grade must be a number. Please enter a valid grade");
            continue;
        }

        if(parsedGrade < 0  || parsedGrade > 100) {
            alert("Grade must be between 0 and 100. Please enter a valid grade");
            continue;
        }

        inputGrades.push(parsedGrade);
        gradeIndex++;
    }

    // create student object and add it to the students array
    const student = {
        id : studentNumber,
        name : validatedName,
        age : validatedAge,
        grades : inputGrades,
        isActive : validatedIsActive
    };

    students.push(student);
    console.log(`Student #${studentNumber} ${validatedName} added successfully!`);
}

console.log("\n Generating 5 random grades per student");
for(let i = 0; i < students.length; i++) {
    const randomGrades = [];

    for(let g = 0; g < 5; g++) {
        const randomGrade = Math.floor(Math.random() * (MAX_GRADE - MIN_GRADE + 1)) + MIN_GRADE;
        randomGrades.push(randomGrade);
    }

    // Merge the user's 3 grades with the 5 random grades using spread operator
    students[i].grades = [...students[i].grades, ...randomGrades];

    console.log(`student ${students[i].name} random grades added: ${randomGrades.join(", ")}`);
    console.log(`student ${students[i].name} final grades : ${students[i].grades.join(", ")}`);
}

console.log("\n── Array Operations ──");

// push() - add a new student to the end of the array
const newStudent = {
    id : students.length + 1,
    name : "New Student",
    age : 15,
    grades : [85, 90, 78],
    isActive : false
};
students.push(newStudent);
console.log(`push() Added "${newStudent.name}". # of students: ${students.length}`);

// pop() - remove the last student from the array
const removedStudent = students.pop();
console.log(`pop() Removed "${removedStudent.name}". # of students: ${students.length}`);

// search for a student by name
console.log("\n── Search for a student by name entered by the user ──");
const rawSearchName = prompt("Enter the student name you want to search for:");
const searchName = (rawSearchName ?? "").trim();

let foundStudent = null;
if(searchName === "") {
    console.log("No name entered. Skipping search.");
}
else {
    for(let i = 0; i < students.length; i++) {
        if(students[i].name.toLowerCase() === searchName.toLowerCase()) {
            foundStudent = students[i];
            break;
        }
    }

    console.log(`Search result for "${searchName}" :`, 
    foundStudent ? `${foundStudent.name} exists with ID ${foundStudent.id}` : "Not found" );
}

// search for a student by name who has a specific grade
console.log("\n── Search for a student by name and grade entered by the user ──");
const rawSearchName2 = prompt("Enter the student name you want to search for (with grade):");
const searchName2 = (rawSearchName2 ?? "").trim();

const rawSearchGrade = prompt("Enter the grade you want to search for:");
const searchGrade = parseFloat((rawSearchGrade ?? "").trim());

let foundStudent2 = null;
let gradeFound = false;

if(searchName2 === "") {
    console.log("No name entered. Skipping search.");
} else {
    // outer loop: go through each student
    searchLoop:
    for(let i = 0; i < students.length; i++) {
        // only check grades if the name matches
        if(students[i].name.toLowerCase() === searchName2.toLowerCase()) {
            foundStudent2 = students[i];

            // inner loop: go through this student's grades
            for(let g = 0; g < students[i].grades.length; g++) {
                if(students[i].grades[g] === searchGrade) {
                    gradeFound = true;
                    break searchLoop; // grade found — exit both loops immediately
                }
            }

            break searchLoop; // name matched but grade was not found — stop the outer loop   
        }
        // if name did not match — outer loop continues to the next student naturally
    }
}

if(!foundStudent2) {
    console.log(`Search result: "${searchName2}" was not found.`);
} else if(gradeFound) {
    console.log(`Search result: "${foundStudent2.name}" exists (ID: ${foundStudent2.id}) and has the grade ${searchGrade}.`);
} else {
    console.log(`Search result: "${foundStudent2.name}" exists (ID: ${foundStudent2.id}) but does not have the grade ${searchGrade}.`);
}

// sort() - sort students by name in ascending order
// Step 1: copy the array using spread (...)
// We do this because .sort() sorts IN PLACE — meaning it would change
// the original students array. We want to keep the original order intact.

// Step 2: sort the copied array alphabetically by student name
// .sort() takes a comparison function with two parameters (a, b)
// which represent any two students being compared at a given moment.

// a.name.localeCompare(b.name) compares the two names as strings:
//  returns a negative number if a comes before b  (keep this order)
//  returns a positive number if a comes after  b  (swap them)
//  returns 0                 if they are equal    (no change)

// .sort() uses these return values to decide whether to swap or not,
// and keeps doing comparisons until the whole array is in order.
const sortedStudents = [...students].sort((a,b)=> a.name.localeCompare(b.name));

// Step 3: extract just the names and join them into one readable string
// .map() loops over every student and pulls out only the name property,
// producing a new array like ["Ali", "Layla", "Sara"].
// .join(", ") then merges that array into one string: "Ali, Layla, Sara"
console.log("\nStudents sorted by name Alphabetically:", sortedStudents.map(s => s.name).join(", "));

// slice() - take a slice of the students array (e.g., first 2 students)
const slicedStudents = students.slice(0,2);
console.log("\nFirst 2 students (slice):", slicedStudents.map(s => s.name).join(", "));

// join() — turn all names into a single string
console.log("\n Student Names using join():");
const allNamesJoined = students.map(s => s.name).join(" | ");
console.log("Students Names  :", allNamesJoined);

// do-while — loop through students and print their names
console.log("\nList of Students:");
let i = 0;
do {
    console.log(`${i + 1}. ${students[i].name}`);
    i++;
} while (i < students.length);

// for-of - loop through students and print their grades
console.log("\nGrades of each student");
for(const student of students) {
    console.log(`\nGrades of ${student.name}: ${student.grades.join(", ")}`);
}

// while() - loop through students and print the active ones
console.log("\nActive students:");
let index = 0;
let activeCount = 0;

while(index < students.length) {
    if(students[index].isActive) {
        console.log(`${students[index].name} is active.`);
        activeCount++;
    }
    index++;
}
if(activeCount === 0) {
    console.log("No active students found.");
}

// using nested loops to print each student's grades
console.log("\nStudent Grades:");
for(let i = 0; i < students.length; i++) {
    console.log(`\n Student: ${students[i].name}`);
    for(let g = 0; g < students[i].grades.length; g++) {
        const grade = students[i].grades[g];
        console.log(`Grade ${g + 1}: ${grade}`);
    }
}

// Formatted Report + Summary Table

const summaryData = []; // hold one row object per student for the summary table
const reportLines = []; // hold lines of the formatted report

for(const student of students) {
    // calculate average grade
    let gradeSum = 0;
    for(const grade of student.grades) {
        gradeSum += grade;
    }
    const averageGrade = parseFloat((gradeSum / student.grades.length).toFixed(2));

    // find the highest grade
    let highestGrade = student.grades[0];
    for(let i = 1; i < student.grades.length; i++) {
        if(student.grades[i] > highestGrade) {
            highestGrade = student.grades[i];
        }
    }

    // classify performance based on average grade
    let classification;
    if(averageGrade >= 85) {
        classification = "Excellent";
    } else if(averageGrade >= 60) {
        classification = "Good";
    } else {
        classification = "Needs Improvement";
    }

    // determine active status
    const studentActive = student.isActive ? "Active" : "Inactive";

    const report = `
    --------------------------------------
    ID : ${String(student.id)}
    Name : ${student.name}
    Age : ${String(student.age)}
    Grades: ${student.grades.join(", ")}
    Average Grade: ${String(averageGrade)}
    Highest Grade: ${String(highestGrade)}
    Classification: ${classification}
    Status: ${studentActive}
    --------------------------------------
    `;
    reportLines.push(report);

    // add row data for summary table
    summaryData.push({
        "Student Name" : student.name,
        "Average Grade" : averageGrade,
        "Status" : classification,
        "Active/Inactive" : studentActive
    });
}

// print the formatted report
console.log("\n── Formatted Report ──");
for(const line of reportLines) {
    console.log(line);
}

// print summary table
console.log("\n── Summary Table ──");
console.table(summaryData);

// Section one: (var, let, const) -> scope, reassignment, redeclaration, hoisting

// var -> function scope, can be reassigned and redeclared, hoisted
console.log("--- var: hoisting ---");
console.log("studentName before declaration:", studentName); // undefined (var is hoisted)
var studentName; //naming convention: camelCase

var studentName = "Ahmed Ali";
console.log("studentName after first assignment:", studentName); // Ahmed Ali
console.log("studentName on window object:", window.studentName); // become a property of window object

var studentName = "Sara Ahmed"; // redeclaration
console.log("studentName after redeclaration:", studentName); // Sara Ahmed

studentName = "Omar Hassan"; // reassignment
console.log("studentName after reassignment:", studentName); // Omar Hassan

var studentName = "Laila Mohamed"; // redeclaration again
console.log("studentName after second redeclaration:", studentName); // Laila Mohamed

console.log("--- var: block scope demo ---");
{
    // This block does not create a new scope for var, so it affects the outer variable
    var studentName = "Youssef Gamal";
    console.log("studentName INSIDE block:", studentName); // Youssef Gamal
}
console.log("studentName OUTSIDE block (var leaks out):", studentName); // Youssef Gamal

// let -> block scope, can be reassigned but not redeclared, not hoisted
console.log("\n--- let: block scope and reassignment ---");
// console.log(studentAge); // ReferenceError: Cannot access 'studentAge' before initialization (let is not hoisted)

let studentAge = 20;
console.log("studentAge after declaration:", studentAge); // 20

// let studentAge = 25; // SyntaxError: Identifier 'studentAge' has already been declared (let cannot be redeclared)

studentAge = 22; // reassignment
console.log("studentAge after reassignment:", studentAge); // 22

console.log("--- let: block scope demo ---");
{
    let studentAge = 30; // block scope, does not affect the outer variable
    console.log("studentAge INSIDE block:", studentAge); // 30
}
console.log("studentAge OUTSIDE block (let stays contained):", studentAge); // 22

// const -> block scope, cannot be reassigned or redeclared, not hoisted
console.log("\n--- const: cannot be reassigned or redeclared ---");
// console.log(studentGrade); // ReferenceError: Cannot access 'studentGrade' before initialization (const is not hoisted)

const studentGrade = "A";
console.log("studentGrade after declaration:", studentGrade); // A

// const studentGrade = "B"; // SyntaxError: Identifier 'studentGrade' has already been declared (const cannot be redeclared)
// studentGrade = "B"; // TypeError: Assignment to constant variable. (const cannot be reassigned)

console.log("--- const: block scope demo ---");
{
    const studentGrade = "C"; // block scope, does not affect the outer variable
    console.log("studentGrade INSIDE block:", studentGrade); // C
}
console.log("studentGrade OUTSIDE block (const stays contained):", studentGrade); // A

// Section two: Data types -> primitive (string, number, boolean, null, undefined) and non-primitive (object, array, function)
console.log("\n--- Primitive Data Types ---");
let studentCity = "Cairo"; // string
let studentScore = 95; // number
let isStudentPassed = true; // boolean
let studentNickname = null; // null
let studentHobby; // undefined

console.log("studentCity value:", studentCity, "| typeof:", typeof studentCity);
console.log("studentScore value:", studentScore, "| typeof:", typeof studentScore);
console.log("isStudentPassed value:", isStudentPassed, "| typeof:", typeof isStudentPassed);
console.log("studentNickname value:", studentNickname, "| typeof:", typeof studentNickname, "(quirk: null shows as object)");
console.log("studentHobby value:", studentHobby, "| typeof:", typeof studentHobby); 

console.log("\n--- Non-Primitive Data Types ---");
let studentObj = {
    name: "Ahmed Ali",
    age: 20,
    city: "Cairo"
};
let studentSubjects = ["Math", "Science", "History"];
let gradeCalc = function(a, b) { return a + b; };

console.log("studentObj value:", studentObj, "| typeof:", typeof studentObj);
console.log("studentSubjects value:", studentSubjects, "| typeof:", typeof studentSubjects, "| isArray:", Array.isArray(studentSubjects));
console.log("gradeCalc value:", gradeCalc, "| typeof:", typeof gradeCalc);

// Section three: Strings -> escape, concatenation, template literals
console.log("\n--- Escape Sequences ---");
let introLine = "Student Name:\tOmar\nLevel:\t\tBeginner";
console.log("escape sequences (\\t = tab, \\n = new line):\n" + introLine);

console.log("\n--- String Concatenation with + ---");
let studentName_str = "Omar";
let levelLabel = "Beginner";
let concatSentence = "Student Name: " + studentName_str + " — Level: " + levelLabel;
console.log("concatenation result:", concatSentence);

console.log("\n--- Template Literals ---");
let templateSentence = `Student Name: ${studentName_str} — Level: ${levelLabel}`;
console.log("template literal result:", templateSentence);

// Section four: String Methods -> trim, toUpperCase, includes, slice, replace
console.log("\n--- String Methods ---");
let inputStr = " javascript is awesome!";
console.log("original string:", `"${inputStr}"`);
console.log("trim()       — removes whitespace from both ends:", `"${inputStr.trim()}"`);
console.log("slice(0,10)  — extracts characters from index 0 to 9:", `"${inputStr.trim().slice(0, 10)}"`);
console.log("toUpperCase()— converts all characters to uppercase:", `"${inputStr.trim().toUpperCase()}"`);
console.log("includes()   — checks if 'awesome' exists in string:", inputStr.includes("awesome"));
console.log("repeat(2)    — repeats the string 2 times:", `"${inputStr.trim().repeat(2)}"`);
console.log("replace()    — replaces 'awesome' with 'POWERFUL':", `"${inputStr.trim().replace("awesome", "POWERFUL")}"`);

// Section five: Arithmetic Operators, Type coercion
console.log("\n--- Arithmetic Operators ---");
let a = 10, b = 3;
console.log(`${a} + ${b} = `, a + b, " (addition)");
console.log(`${a} - ${b} = `, a - b, " (subtraction)");
console.log(`${a} * ${b} = `, a * b, " (multiplication)");
console.log(`${a} / ${b} = `, a / b, " (division)");
console.log(`${a} % ${b} = `, a % b, " (modulus — remainder)");

console.log("\n--- Unary Operators ---");
let counter = 5;
console.log('unary + converts string "42" to number:', +"42");
console.log("unary - negates counter (5):", -counter);

console.log("\n--- Assignment Operators ---");
let score = 100;
console.log("score initial value:", score);
score += 10; console.log("score += 10 (add and assign)    →", score);
score -= 5;  console.log("score -= 5  (subtract and assign) →", score);
score *= 2;  console.log("score *= 2  (multiply and assign) →", score);
score /= 3;  console.log("score /= 3  (divide and assign)   →", score);

console.log("\n--- Implicit Type Coercion ---");
console.log('"5" + 2 =', "5" + 2, " (string + number → string concatenation)");
console.log('"5" - 2 =', "5" - 2, " (string - number → numeric subtraction)");
console.log("true + 1 =", true + 1, " (boolean + number → true becomes 1)");

console.log("\n--- Explicit Type Coercion ---");
console.log("Number('42')     =", Number("42"),     " (string to number)");
console.log("Number(true)     =", Number(true),     " (boolean true to number → 1)");
console.log("String(100)      =", String(100),      " (number to string)");
console.log("Boolean(0)       =", Boolean(0),       " (0 is falsy → false)");
console.log("Boolean('hello') =", Boolean("hello"), " (non-empty string is truthy → true)");

// Section six: Numbers and Math Object
console.log("\n--- Number Methods ---");
const pi = 3.14159265;
console.log("pi value:", pi);
console.log("pi.toFixed(2)          — rounds to 2 decimal places:", pi.toFixed(2));
console.log("parseInt('42px')       — extracts integer from string:", parseInt("42px"));
console.log("parseFloat('3.5')      — extracts float from string:", parseFloat("3.5"));
console.log("Number.isInteger(7)    — checks if 7 is an integer:", Number.isInteger(7));
console.log("Number.isInteger(7.5)  — checks if 7.5 is an integer:", Number.isInteger(7.5));

console.log("\n--- Math Object Methods ---");
console.log("Math.random()          — random number between 0 and 1:", Math.random());
console.log("Math.floor(4.9)        — rounds DOWN to nearest integer:", Math.floor(4.9));
console.log("Math.ceil(4.1)         — rounds UP to nearest integer:", Math.ceil(4.1));
console.log("Math.max(1, 5, 3)      — returns the largest value:", Math.max(1, 5, 3));
console.log("Math.min(1, 5, 3)      — returns the smallest value:", Math.min(1, 5, 3));