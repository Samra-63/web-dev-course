// 1. COMPARISON OPERATORS (=== vs !==)
console.log("--- 1. Comparison Operators ---");

console.log(5 === 5);       
console.log(5 === "5");     
console.log(5 !== "5");     
console.log(10 > 5);        
console.log(3 < 1);         
console.log(3 >= 3);        
console.log(4 <= 2);        

// Strict (===) vs Loose (==)
console.log(5 == "5");      
console.log(0 == false);   
console.log(0 === false);   

// Assignment (=) 
let x = 10; //
console.log("x =", x);


// 2. LOGICAL OPERATORS (&&, ||, !)
console.log("\n--- 2. Logical Operators ---");

let age = 20;
let hasID = true;

console.log("Can enter (18+ AND ID):", age >= 18 && hasID); // true
console.log("AND with false:", age >= 18 && false);          // false

let isWeekend = false;
let isHoliday = true;
console.log("Is day off (Weekend OR Holiday):", isWeekend || isHoliday); // true

// ! (NOT)
console.log("!isHoliday:", !isHoliday); // false


// 3. CONDITIONALS (if, else if, else) & TERNARY
console.log("\n--- 3. Conditionals & Ternary ---");


let userAge = 20;
if (userAge >= 18) {
  console.log("Welcome, adult!");
}


let minorAge = 15;
if (minorAge >= 18) {
  console.log("Adult");
} else {
  console.log("Minor"); 
}


let marks = 72;
if (marks >= 80) {
  console.log("Grade: A");
} else if (marks >= 70) {
  console.log("Grade: B"); 
} else if (marks >= 60) {
  console.log("Grade: C");
} else {
  console.log("Grade: F");
}

// Ternary operator (short 1-line choice)
let statusText = userAge >= 18 ? "Adult" : "Minor";
console.log("Ternary status:", statusText);

// 4. FUNCTIONS (Regular vs Arrow, Params, Return)
console.log("\n--- 4. Functions ---");
sayHi();

function sayHi() {
  console.log("Hi! (Regular function)");
}

// Parameters & arguments
function greet(name) {
  // name = parameter
  console.log("Hello, " + name + "!");
}
greet("Ayesha"); // "Ayesha" = argument
greet("Bilal");

// return vs no return
function squareWithReturn(n) {
  return n * n;
}

function squareWithoutReturn(n) {
  n * n; 
}

let goodSquare = squareWithReturn(4);
let badSquare = squareWithoutReturn(4);
console.log("With return:", goodSquare);     // 16
console.log("Without return:", badSquare);   // undefined

// Arrow functions
const add = (a, b) => a + b;         // implicit return (single expression)
const doubleNum = n => n * 2;        // single parameter, no extra parens needed
const sayHelloArrow = () => "Hello!"; // no parameters

console.log("Arrow add:", add(2, 3));        // 5
console.log("Arrow double:", doubleNum(6));  // 12
console.log("Arrow hello:", sayHelloArrow()); // Hello!

// 5. VARIABLE SCOPE (Global, Function, Block)
console.log("\n--- 5. Variable Scope ---");

const siteName = "MySite"; // Global scope

function testScope() {
  const total = 100; // Function scope
  console.log("Inside function -> siteName:", siteName); // accessible
  console.log("Inside function -> total:", total);       // accessible

  if (true) {
    let temp = 5; // Block scope (let/const inside {})
    console.log("Inside block -> temp:", temp); // accessible
  }

  // console.log(temp); // ReferenceError

testScope();
// console.log(total); // ReferenceError:


// 6. LIVE DEMO (Putting It All Together)
console.log("\n--- 6. Live Demo ---");

function getGrade(score) {
  if (score >= 80) {
    return "A";
  } else if (score >= 70) {
    return "B";
  } else if (score >= 60) {
    return "C";
  } else {
    return "F";
  }
}

const isPass = (score) => score >= 60;

console.log("Grade (72):", getGrade(72));
console.log("Result (72):", isPass(72) ? "Pass" : "Fail");}
