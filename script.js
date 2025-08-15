// ====================
// Part 1: Variables & Conditionals
// ====================

let userName = "Joan";
let userAge = 22;

if (userAge >= 18) {
    console.log(`${userName} is an adult.`);
} else {
    console.log(`${userName} is a minor.`);
}

// ====================
// Part 2: Custom Functions
// ====================

function changeText() {
    document.getElementById("description").textContent = "Wow! You changed the text! 🎉";
    document.getElementById("description").style.color = "#ffd369";
}

function listNumbers(limit) {
    let numberList = document.getElementById("numberList");
    numberList.innerHTML = ""; // clear existing list

    for (let i = 1; i <= limit; i++) {
        let li = document.createElement("li");
        li.textContent = `Number: ${i}`;
        numberList.appendChild(li);
    }
}

function resetContent() {
    document.getElementById("description").textContent = "Click the buttons below to see some DOM magic! ✨";
    document.getElementById("description").style.color = "white";
    document.getElementById("numberList").innerHTML = "";
}

// ====================
// Part 3: Loops
// ====================

// For loop
for (let i = 1; i <= 3; i++) {
    console.log(`For loop count: ${i}`);
}

// While loop
let count = 0;
while (count < 3) {
    console.log(`While loop count: ${count}`);
    count++;
}

// ====================
// Part 4: DOM Interactions
// ====================

// 1. Change text
document.getElementById("changeTextBtn").addEventListener("click", changeText);

// 2. Add list of numbers
document.getElementById("listNumbersBtn").addEventListener("click", () => {
    listNumbers(5);
});

// 3. Reset content
document.getElementById("resetBtn").addEventListener("click", resetContent);

// Extra: Add underline style on title
document.getElementById("title").style.textDecoration = "underline";
