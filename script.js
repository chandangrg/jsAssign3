// -------------------------------
// Hands-on 1
// -------------------------------
let student = {
    name: "John Doe",
    marks: 72
};

if (student.marks >= 50) {
    console.log("Pass");
} else {
    console.log("Fail");
}
console.log(`Name: ${student.name}, Marks: ${student.marks}`);


// -------------------------------
// Hands-on 2
// -------------------------------
console.log("Even numbers from 1 to 100:");
for (let i = 1; i <= 100; i++) {
    if (i % 2 === 0) {
        console.log(i);
    }
}


// -------------------------------
// Hands-on 3
// -------------------------------
let studentDetails = {
    name: "Alice",
    age: 20,
    grade: "A",
    city: "New York"
};

let favouriteSubjects = ["Math", "Science", "English", "History", "Art"];

console.log("Student Details:");
for (let key in studentDetails) {  // for...in loop for object
    console.log(`${key}: ${studentDetails[key]}`);
}

console.log("Favourite Subjects:");
for (let subject of favouriteSubjects) { // for...of loop for array
    console.log(subject);
}


// -------------------------------
// JavaScript Functions Assignment
// -------------------------------

// 1. Greeting Function
function greet(name) {
    console.log(`Hello, ${name}! Welcome.`);
}

// 2. Even or Odd Checker
function checkEvenOdd(number) {
    if (number % 2 === 0) {
        console.log("Even");
    } else {
        console.log("Odd");
    }
}

// 3. Square Calculator
function square(num) {
    return num * num;
}

// 4. Maximum of Two Numbers
function maxOfTwo(a, b) {
    return a > b ? a : b;
}

// Test the functions
greet("Michael");
checkEvenOdd(7);
console.log("Square of 5:", square(5));
console.log("Max of 8 and 12:", maxOfTwo(8, 12));


// -------------------------------
// Arrow Function Versions
// -------------------------------
const greetArrow = (name) => console.log(`Hello, ${name}! Welcome.`);
const checkEvenOddArrow = (number) => console.log(number % 2 === 0 ? "Even" : "Odd");
const squareArrow = (num) => num * num;
const maxOfTwoArrow = (a, b) => a > b ? a : b;

// Test arrow functions
greetArrow("Emma");
checkEvenOddArrow(10);
console.log("Square of 9:", squareArrow(9));
console.log("Max of 20 and 15:", maxOfTwoArrow(20, 15));
