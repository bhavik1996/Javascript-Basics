// 1. Accessing Specific Value
let shoppingList = ["Milk", "Eggs", "Bread", ["Apples", "Bananas", "Oranges"], ["Potatoes", "Tomatoes", "Onions"]];

console.log(shoppingList[0]);

// 2. Implementing push Method
shoppingList.push = ["Carrots"];
console.log(shoppingList);

// 3. Implementing pop Method
shoppingList.pop();
console.log(shoppingList);

// 4. Implementing splice Method
shoppingList.splice(4, 2, "Cucumbers , Bell Peppers");
console.log(shoppingList);

let student = {
  name: "Amit",
  age: 20,
  grade: "A",
  address: {
    street: "123 Main St",
    city: "Anytown",
    country: "India",
  },
};

// 1. Fetching Specific Value
console.log(student.name);

// 2. Adding Value
student.phone = "123-456-7890";
console.log(student);

// 3. Removing Value
delete student.grade;
console.log(student);

// 4. Modifying Value
student["age"] = "21";
console.log(student);

// Conditionals assignments

// Task 1.
let number = 0;

if (number > 0) {
  console.log("Positive");
} else if (number < 0) {
  console.log("Negative");
} else {
  console.log("Zero");
}

number > 0 ? console.log("Positive") : console.log("Negative");

// Task 2.

//  "A" - between 90 and 100,
//  "B" - between 80 and 89,
//  "C" - between 70 and 79,
//  "D" - between 60 and 69,
//  "F" - below 60.

let studentsGrade = 81;
let grades;

if (studentsGrade >= 90 && studentsGrade <= 100) {
  grades = "A";
} else if (studentsGrade >= 80 && studentsGrade <= 89) {
  grades = "B";
} else if (studentsGrade >= 70 && studentsGrade <= 79) {
  grades = "C";
} else if (studentsGrade >= 60 && studentsGrade <= 69) {
  grades = "D";
} else {
  grades = "F";
}
console.log("grades", grades);

// Task 3.

let today = null;
console.log("today");
if (today) {
  console.log("Positive");
} else {
  console.log("Negative");
}
