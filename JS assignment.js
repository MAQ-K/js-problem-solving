// #1 Personalized Greeting

var name = prompt("What is your name?")
var age = prompt("What is your age?")
console.log("Hello " + name + "! You are " + age + " years old and you were born around " + (2026 - age))

// #2 Currency Converter

var amount = prompt("Enter the amount in EGP: ");    
console.log(amount + " EGP = $" + (amount / 47.22).toFixed(2) + " USD, €" + (amount / 54.35).toFixed(2) + " EUR, £" + (amount / 61.95).toFixed(2) + " GBP");

// #3 Even or Odd Checker

var num = prompt("enter a number: ")
if (num % 2 == 0){
    console.log(num + " is an even number")
}else{
    console.log(num + " is an odd number")
}

// #4 Time-based Greeting

var time = prompt("Enter time ");
if (time < 10) {
    console.log("Good morning!")
}else if (time < 20) {
    console.log("Good afternoon!")
}else {
    console.log("Good evening!")
}

// #5 Grade Average and Pass/Fail Status

var grade1 = prompt("enter 1st grade: ")
var grade2 = prompt("enter 2st grade: ")
var grade3 = prompt("enter 3st grade: ")
var avarage = (Number(grade1) + Number(grade2) + Number(grade3)) / 3    
// console.log(avarage)

if (avarage >= 50){
    console.log("Average: " + parseFloat(avarage).toFixed(2) + ", Status: Pass")
}
else {
    console.log("Average: " + parseFloat(avarage).toFixed(2) + ", Status: Fail")
}

// #6 Simple Calculator

  var a = Number(prompt("First number:"));
  var b = Number(prompt("Second number:"));
  var op = prompt("Operator (+ - * /):");
  switch (op) {
    case "+": console.log(`${a} + ${b} = ${a + b}`); break;
    case "-": console.log(`${a} - ${b} = ${a - b}`); break;
    case "*": console.log(`${a} * ${b} = ${a * b}`); break;
    case "/":
      if (b === 0) console.log("Cannot divide by zero");
      else console.log(`${a} / ${b} = ${a / b}`);
      break;
    default: console.log("Invalid operator");
  }


// #7 Multiplication Table

  var n = prompt("Enter a number:");
  var result = "";

  for (let i = 1; i <= 10; i++) {
      result += `${n} x ${i} = ${n * i}\n`;
  }

  console.log(result);


// #8 Even Numbers Printer
for (let i = 2; i <= 10; i += 2) {
  console.log(i);
}

// #9 Factorial of 5 (accumulator pattern)

  let result = 1;
  for (let i = 1; i <= 5; i++) {
    result *= i;
  }
  console.log(result); // 120


// #10 Smallest integer n where n * n > 50

  var n = 1;
  while (n * n <= 50) {
    n++;
  }
  console.log(n); // 8


// #11 Value Swapper (no third variable)

  let num1 = Number(prompt("First number:"));
  let num2 = Number(prompt("Second number:"));
  num1 = num1 + num2;
  num2 = num1 - num2; 
  num1 = num1 - num2; 
  console.log(`After Swapping: num1=${num1}, num2=${num2}`);

// #12 Movie Access Checker
// Boolean("no") is true (any non-empty string is truthy), so compare the text instead.

  var  age = Number(prompt("Your age:"));
  var hasTicket = prompt("Do you have a ticket? (yes/no)").toLowerCase() === "yes";
  console.log(`Access granted: ${age >= 18 || hasTicket}`);


// #13 Largest Number Finder (nested if)

  var a = Number(prompt("First number:"));
  var b = Number(prompt("Second number:"));
  var c = Number(prompt("Third number:"));
  var largest;
  if (a >= b) {
    if (a >= c) largest = a;
    else largest = c;
  } else {
    if (b >= c) largest = b;
    else largest = c;
  }
  console.log(`Largest number is: ${largest}`);


// #14 Salary Calculator (overtime after 40 hours = 1.5x)

  var hours = Number(prompt("Hours worked:"));
  var rate = Number(prompt("Hourly rate:"));
  let regular, overtime;
  if (hours > 40) {
    regular = 40 * rate;
    overtime = (hours - 40) * rate * 1.5;
  } else {
    regular = hours * rate;
    overtime = 0;
  }
  console.log(`Regular: $${regular}, Overtime: $${overtime}, Total: $${regular + overtime}`);


// #15 BMI Calculator

  var weight = Number(prompt("Weight (kg):"));
  var height = Number(prompt("Height (m):"));
  var bmi = weight / (height * height);
  var category;
  if (bmi < 18.5) category = "Underweight";
  else if (bmi < 25) category = "Normal weight";
  else if (bmi < 30) category = "Overweight";
  else category = "Obese";
  console.log(`BMI: ${bmi.toFixed(2)} - ${category}`);


// #16 Shopping Cart Total
// From the examples: tax and discount are both calculated on the original amount.
// final = amount + tax - discount

  var amount = Number(prompt("Purchase amount:"));
  var tax = amount * 0.1;
  var discount = 0;
  if (amount > 100) {
    discount = amount * 0.05;
  }
  const final = amount + tax - discount;
  console.log(`Subtotal: $${amount}, Tax: $${tax}, Discount: $${discount}, Final: $${final}`);


// #17 ATM Simulator

  var balance = Number(prompt("Current balance:"));
  var operation = Number(prompt("1: Balance, 2: Withdraw, 3: Deposit"));
  switch (operation) {
    case 1:
      console.log(`Your balance is: $${balance}`);
      break;
    case 2: {
      var amount = Number(prompt("Amount to withdraw:"));
      if (amount > balance) {
        console.log("Insufficient funds");
      } else {
        balance -= amount;
        console.log(`Withdrew $${amount}. New balance: $${balance}`);
      }
      break;
    }
    case 3: {
      var amount = Number(prompt("Amount to deposit:"));
      balance += amount;
      console.log(`Deposited $${amount}. New balance: $${balance}`);
      break;
    }
    default:
      console.log("Invalid operation");
  }


// #18 FizzBuzz
for (let i = 1; i <= 100; i++) {
  if (i % 15 === 0) console.log(" FizzBuzz ");
  else if (i % 3 === 0) console.log(" Fizz ");
  else if (i % 5 === 0) console.log(" Buzz ");
  else console.log(" " + i + " ");
}

// #19 Left Triangle Star Pattern

  var rows = Number(prompt("Number of rows:"));
  for (let i = 1; i <= rows; i++) {
    let line = "";
    for (let j = 1; j <= i; j++) {
      line += "*";
    }
    console.log(line);
  }


// #20 Right Triangle Star Pattern (right-aligned)

  var rows = Number(prompt("Number of rows:"));
  for (let i = 1; i <= rows; i++) {
    let line = "";
    for (let s = 1; s <= rows - i; s++) line += " ";
    for (let j = 1; j <= i; j++) line += "*";
    console.log(line);
  }

