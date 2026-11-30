// 1. ARRAYS: BASICS, END, START, SLICE, SPLICE
const fruits = ["apple", "banana", "cherry"];
console.log("Length:", fruits.length); 
console.log("First:", fruits[0]); 
console.log("Last:", fruits[fruits.length - 1]); 

// Changing an item
fruits[1] = "mango";
console.log("After index update:", fruits); 

// push() and pop() -> work at the END (mutate original)
const newLengthAfterPush = fruits.push("grape");
console.log("After push:", fruits, "| New length:", newLengthAfterPush);

const poppedFruit = fruits.pop();
console.log("After pop:", fruits, "| Removed:", poppedFruit);

// unshift() and shift() -> work at the START (mutate original)
const newLengthAfterUnshift = fruits.unshift("kiwi");
console.log("After unshift:", fruits, "| New length:", newLengthAfterUnshift);

const shiftedFruit = fruits.shift();
console.log("After shift:", fruits, "| Removed:", shiftedFruit);

// slice(start, end) -> copies into a NEW array (end is NOT included)
const letters = ["a", "b", "c", "d", "e"];
const slicedPart = letters.slice(1, 3);
console.log("Sliced (1, 3):", slicedPart); // ["b", "c"]
console.log("Original after slice:", letters); // ["a", "b", "c", "d", "e"]

// splice(start, deleteCount, ...itemsToAdd) -> mutates ORIGINAL array
const removedLetters = letters.splice(1, 2); // removes "b", "c"
console.log("Removed with splice:", removedLetters); // ["b", "c"]
console.log(letters); // ["a", "d", "e"]

letters.splice(1, 0, "X"); // inserts "X" at index 1 without removing anything
console.log("After splice insert:", letters); // ["a", "X", "d", "e"]

// 2. LOOPS: for AND while
// for loop counting 1 to 5
for (let i = 1; i <= 5; i++) {
  console.log("Hello " + i);
}

// for loop through an array (always use < length, not <=)
const colors = ["red", "green", "blue"];
for (let i = 0; i < colors.length; i++) {
  console.log(`Index ${i}:`, colors[i]);
}

// while loop (make sure the condition eventually becomes false!)
let count = 1;
while (count <= 3) {
  console.log("While count:", count);
  count++; // Crucial: prevents an infinite loop
}

// 3. MODERN ARRAY METHODS: forEach, map, filter
const numbers = [1, 2, 3, 4];

// forEach: runs an action for each item (returns undefined)
numbers.forEach((n) => {
  console.log("n * 10 =", n * 10);
});

// map: transforms every item into a NEW array of the same length
const doubled = numbers.map((n) => n * 2);
console.log("Doubled:", doubled); // [2, 4, 6, 8]
console.log("Numbers still unchanged:", numbers); // [1, 2, 3, 4]

// filter: keeps only items matching the condition in a NEW array
const evens = numbers.filter((n) => n % 2 === 0);
console.log("Evens:", evens); // [2, 4]

// 4. OBJECTS & NESTED OBJECTS
const student = {
  name: "Ayesha",
  age: 20,
  isEnrolled: true,
  address: {
    city: "Attock",
    country: "Pakistan",
  },
  subjects: ["HTML", "CSS", "JS"],
};

// Dot and bracket notation
console.log("Name:", student.name); // "Ayesha"
console.log("Age (bracket):", student["age"]); // 20

// Dynamic key lookup with brackets
const keyName = "isEnrolled";
console.log("Dynamic key:", student[keyName]); // true

// Update, add, and delete properties
student.age = 21;
student.batch = "Fall 2026";
delete student.isEnrolled;
console.log("Updated student:", student);

// Accessing nested object & nested array
console.log("City:", student.address.city); // "Attock"
console.log("First subject:", student.subjects[0]); // "HTML"
console.log("Missing key:", student.nonExistentKey); // undefined

// 5. LIVE DEMO: ARRAY OF OBJECTS + filter + map + forEach
const students = [
  { name: "Ayesha", marks: 85 },
  { name: "Bilal", marks: 55 },
  { name: "Sara", marks: 72 },
];

const passed = students.filter((s) => s.marks >= 60);
const passedNames = passed.map((s) => s.name);
passedNames.forEach((name) => console.log("Passed student:", name));