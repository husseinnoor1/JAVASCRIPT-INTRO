// ================================
// Part 1: Variables and Conditionals
// ================================

let userName = "Alice";
let userAge = 21;

if (userAge >= 18) {
  console.log(`${userName} is an adult.`);
} else {
  console.log(`${userName} is a minor.`);
}

// ================================
// Part 2: Custom Functions
// ================================

// Function 1: Greet the user
function greetUser(name) {
  return `Hello, ${name}! Welcome to the site.`;
}

// Function 2: Create list items dynamically
function createList(items) {
  const listContainer = document.getElementById("listContainer");
  listContainer.innerHTML = ""; // Clear existing items

  for (let item of items) {
    let li = document.createElement("li");
    li.textContent = item;
    listContainer.appendChild(li);
  }
}

// ================================
// Part 3: Loops
// ================================

// Loop 1: for loop
console.log("Counting from 1 to 5:");
for (let i = 1; i <= 5; i++) {
  console.log(i);
}

// Loop 2: while loop
let count = 0;
console.log("Counting with while loop:");
while (count < 3) {
  console.log(`Count is: ${count}`);
  count++;
}

// ================================
// Part 4: DOM Interactions
// ================================

// DOM Interaction 1: Change heading text
document.getElementById("title").textContent = "Hello from JavaScript!";

// DOM Interaction 2: Change paragraph text
document.getElementById("message").textContent = greetUser(userName);

// DOM Interaction 3: Add click event to button
document.getElementById("actionButton").addEventListener("click", function () {
  const fruits = ["Apple", "Banana", "Cherry", "Date"];
  createList(fruits);
});
