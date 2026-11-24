// "use strict";

/*
console.log("Hello, world!");
console.log("Welcome Everyone");
console.log(100 + 300);
console.log(100 > 2000);

var personName = prompt("What is your name?");
console.log("Hello, " + personName);

var personCity = prompt("What is your City?");
console.log(personCity);


// Data Types
// Primitives and Non-Primitives
Number;
String;
Boolean;
null;
undefined;
NaN; Not a Number
Symbol;
BigInt;

console.log(1000);
console.log("Hi there");
console.log(true);

// NOTE: It is not the same
console.log(typeof null);
console.log(typeof undefined);

console.log("NAME" - 2);

Variables
const myName = "Logesh";
myName = "Logi";
console.log(myName);

const myName = prompt("What is your name?");
const myCity = prompt("From which city you are coming from?");
const myJob = prompt("What are doing for the living?");

// console.log("I'm Logesh");

console.log(`${myName} ${myCity} ${myJob}
    this is another line
    `);

console.log(`
Hello There
Learning is better than reading stuff.
`);

EX: 01 template literals and prompt / alert
<<NAME>> is learing JS from the Scratch.
<<BIRTH DATE>> of <<BIRTH MONTH>>, <<BIRTH YEAR>> is my birthday.
<<CITY_NAME>> is my city.
EXAMPLE FOR NaN: console.log("LOGESH" - 100);

DECISION STATEMENTS
const age = prompt("Enter your age: ");
if (age > 17) {
  console.log("You can cast vote.");
  console.log(
    "You are going to play a important Role by Choosing a Right Candidate",
  );
} else if (age > 15) {
  console.log(`Get yourself Politicized and be aware of things around you!`);
  console.log("You're going to be eligible to vote in a few years");
} else if (age > 8) {
  console.log("Live your life and build your own Ethics");
} else {
  console.log("You cannot vote!...");
  console.log(`Wait for ${18 - age} years to cast your vote`);
}

AND OR NOT Logics
console.log(true && true && true && true);
console.log(false || false || false || false);
console.log(!false);

FIZZ BUZZ Game
1. A number is divisible by 3 and 5 it should say FizzBuzz
2. A number is divisible by 3 it should say Fizz
3. A number is divisible by 5 it should say Buzz
4. Else it should say the number itself.

const num = prompt("Enter your number");
if (num % 3 == 0 && num % 5 == 0) {
  console.log("FizzBuzz");
} else if (num % 3 == 0) {
  console.log("Fizz");
} else if (num % 5 == 0) {
  console.log("Buzz");
} else {
  console.log("Number is ", num);
}

EX: 02 Get persons weight (kgs) and height(m), person's Body Mass Index (BMI's)
Note: 
Finding BMI common formula
BMI = weight [kgs] / (height * height) [m]
Underweight: BMI below 18.5
Healthy Weight: BMI 18.5 to 24.9
Overweight: BMI 25.0 to 29.9
Obesity: BMI 30.0 or greater
*/

// let var const;
// Global / Functional / Block
// ------ Execution Context
// Variable Environment - Global / Functional
// Scope
// this keyword

// Operators In JS
// + - * / ** % Arithmetic Operators
// = += -= *= /= %= Assignment Operators
// && || ! ^ ?? Logical Operators
// < > >= <= == === != !== Comparision Operators
// >> << >>> <<< & | Bitwise Operators
// typeof void delete await instanceof SPECIAL Operators
// () Grouping Operator
// ? : Ternary Operator / Conditional Operator

// Arithmetic Operators
// console.log(1 + 100);
// console.log(123 - 2 + 3 * 2 + 2);
// console.log(10 ** 4);
// Type Coercion Implicit
// console.log("100" + 1);
// console.log("1000" - 2);
// console.log("1200" - 3);
// console.log("5000" * 2 - 3 * 0);

// let num = 100;
// num *= 2;
// num = num * 2
// console.log(num);

// EX: 03 Write a basic JS code to find out whether a Person is able to Get a ride a rollercoaster, by satifying below criteria
// 1. Minimum Height of 155cm
// 2. Person should not have any Vascular or Diabetic or Heart related problems
// 3. Person with Claustrophobic [Optional] if the Person height is not less than 140 cm
// ------- Solution: -------------
// const height = prompt("Enter the person height");
// const hasAnyMedicalIssue = prompt(
//   'Having Vascular or Diabetic or Heart related problems? Type "Y" for yes and "N" for no',
// );
// if (hasAnyMedicalIssue === "N") {
//   if (height >= 155) {
//     console.log("You're good to go!");
//   } else if (
//     prompt('Is he Claustrophobic. Type "Y" for yes and "N" for no') === "Y" &&
//     height >= 140
//   ) {
//     console.log("You are okay to go!");
//   } else {
//     console.log("You cannot go! since your are not having the correct height");
//   }
// } else {
//   console.log(
//     "It is safer for you to not got to the ride, since you have medical history",
//   );
// }

// console.log(myExample);
// var myExample = "Logesh";

// console.log("100" !== 100);
// console.log(100 > 1000 ? "Statement is True" : "Hoo.. Statement is False");

// const timeInHours = prompt("Enter the Time in hrs (24 hrs)");
// if (timeInHours >= 6 && timeInHours < 12) console.log("Good Morning!");
// else console.log("Greetings!...");

// const timeInHours = prompt("Enter the Time in hrs (24 hrs)");
// console.log(
//   timeInHours >= 6 && timeInHours < 12 ? "Good Morning!" : "Greetings!...",
// );

// console.log(1000 > 100 && "Hey There" && "" && "Hello and Welcome Everyone");
// console.log(
//   false ||
//     -100 + 1000 ||
//     1000 > 100 ||
//     "Hey There" ||
//     "" ||
//     "Hello and Welcome Everyone",
// );
// console.log(myJsVariable ?? null ?? "Hello Everyone");

// Functions Part - 1
// *What is Function?
// *Types of Functions in JS
// *Outputs and Inputs in Functions
// *Parameters and Arguments
// Default Parameters
// *Arguments Object
// *Function In Function
// First Class or Higher Order Functions

// Regular Function
// function greetUser(nameOfPerson) {
//   console.log(arguments);
//   return `Hello, ${nameOfPerson}`;
// }

// const greetUser = (nameOfPerson) => `Hello, ${nameOfPerson}`;

// Function Call
// greetUser("Logesh");
// greetUser("Vignesh");

// console.log(greetUser("Hilary"));
// console.log("Hello Everyone");

// function myAgeCalc(birth) {
//   return 2026 - birth;
// }

// Function Expression or Expression Function
// let myAgeCalc = function (birth) {
//   return 2026 - birth;
// };

// Arrow Function
// const myAgeCalc = (birth) => 2026 - birth;
// console.log(myAgeCalc(2000));

// IIFE Immeditely Invoked Functions
// const age = ((birth) => 2026 - birth)(2000);
// console.log(age);

// console.dir(greetUser("Logesh"));

// Rest and Spread
// const [x, y, arr] = [123, 345, ["Logesh", "Pondicherry"]];
// const result = [y, ...arr];
// console.log(result);

// const exampleArrFn = (...args) => {
//   console.log(args);
// };

// exampleArrFn(100, 300, 400);
// exampleArrFn(100);

// EX: 04 We have to build a calculator for Finding the winner in a Volleyball Tournament by giving their series of matches score as a input to a function named `winnerOfTournament`. There 3 different teams have played a series of matches in the tournament with one vs another. Scores are given below
// TEAM 1 : 24 40 10
// TEAM 2 : 30 10 44 12
// TEAM 3 : 50 40 20 09
// ------- SOLUTION
// function winnerOfTournament() {
//   function calcAvgScore(a, b, c, d) {
//     return (a + b + c + d) / arguments.length;
//   }
//   const team1AvgScore = calcAvgScore(24, 40, 10, 0);
//   console.log(team1AvgScore);

//   const team2AvgScore = calcAvgScore(30, 10, 44, 12);
//   console.log(team2AvgScore);

//   const team3AvgScore = calcAvgScore(50, 40, 20, 9);
//   console.log(team3AvgScore);
//   if (team1AvgScore > team2AvgScore && team1AvgScore > team3AvgScore)
//     console.log("Team 1 wins");
//   else if (team2AvgScore > team1AvgScore && team2AvgScore > team3AvgScore)
//     console.log("Team 2 wins");
//   else if (team3AvgScore > team1AvgScore && team3AvgScore > team2AvgScore)
//     console.log("Team 3 wins");
//   else console.log("Draw Match");
// }

// winnerOfTournament();

// LOOPING STATEMENTS
// while LOOP
// let times = prompt("How many times you want to run the loop?"); // 5
// while (times > 100) {
//   console.log("Hey There!...");
//   times--;
// }

// for LOOP
// const arr = [
//   [100, 200, 300, 400],
//   [230, 450, 560],
// ];
// for (let i = 0; i < arr.length; i++) {
//   for (let j = 0; j < arr[i].length; j++) {
//     console.log(i, j, arr[i][j]);
//   }
// }

// for of LOOP
// for (const valueArr of arr) {
//   for (const value of valueArr) console.log(value);
// }

// const characters = ["Steve", "Nancy", "Mike", "Dustin"];
// for (const character of characters) {
//   console.log(character);
// }

// const arr = [
//   [12, 123, 1234],  ["Logesh", "Hilary"],
// ];

// console.log(arr);
//  [[
//   [12, 123, 1234],
//   ["Logesh", "Hilary"],
// ]]

// const arr = [...["Logesh", "Hilary"], "Vignesh", "Abdul"];
// const str = "Hilary";

// console.log(...arr);
// const [[...rest], x, y] = arr;
// console.log([...rest, x, y]);

// // const [...rest] = [...arr];
// // console.log(rest);

// Array and Array Methods
// const arr = [200, 300, 400];
// console.log(arr.at(0));
// const newArr = arr.concat([123, 340, 900]);
// arr.push(123, 90, 120);
// console.log(arr);
// console.log(arr.findIndex((value) => value === 300));
// arr.splice(1);
// console.log(arr);
// console.log(arr.join("T-").split("-"));
// console.log(arr.keys());
// for (const index of arr.entries()) {
//   console.log(index);
// }
// console.log(arr.unshift(1000, 3000, 4000));
// console.log(arr);
// console.log(arr.pop());
// console.log(arr);
// console.log(arr.shift());
// console.log(arr);

// arr.forEach((val, ind, data) => {
//   console.log(val * 2);
// });
// console.log(arr);

// const data = "MyExample";
// console.log(data);

// const newArr = arr.map((val) => val * 2);
// console.log(newArr);

// Objects in Java Script
// console.log(typeof [10, 100]);

// const data = {
//   name: "Logesh",
// };

// console.log(data);

// data.name = "Vignesh";

// const data2 = data;

// data2.na`me = "Hilary";

// Objects
// const arr = [100, 3000, "Logesh"];
// const obj = {
//   name: "Logesh",
//   age: "26",
// };
// // console.log(obj.name);

// // const input = prompt("Ask me whatever you want to know about obj");
// // console.log(obj[input == undefined || input == "" ? "name" : input]);
// // console.log(obj.input);
// let birth = 2002;
// const obj2 = {
//   name: "Logesh",
//   birth: 1994,
//   calcAge: function () {
//     return 2026 - this.birth;
//   },
//   // areYouAMillenial,
// };

// const obj3 = {
//   name: "Hilary",
//   birth: 2003,
//   // areYouAMillenial,
// };

// function alertFn() {
//   return this.birth >= 1986 && this.birth <= 1996
//     ? `${this.name} is a millenial`
//     : `${this.name} isn't a millenial`;
// }
// let custom = "Hello Everyone";
// console.log(this.custom);

// console.log(obj3.areYouAMillenial());
// Object Literals
// let a = { val: 100 };
// let b = a;
// const a = { val: 100 };
// const b = structuredClone(a);
// // const b = { val: 100 };
// b.val = 300;

// console.log(JSON.stringify(c));

// console.log("A: ", a);
// console.log("B: ", b);

// Constructor Functions
// function ObjectConstructor(firstName, lastName, age, city, address) {
//   this.firstName = firstName;
//   this.lastName = lastName;
//   this.age = age;
//   this.city = city;
//   this.address = address;
// }

// // ObjectConstructor.prototype.calcBirth = function () {
// //   return 2026 - this.age;
// // };

// function ObjectConstructor2(brand, productName) {
//   this.brand = brand;
//   this.productName = productName;
//   this.sayMeTheBrand = function () {
//     console.log(
//       `${this.firstName} have a ${this.productName} from ${this.brand}.`,
//     );
//   };
// }

// const obj = {
//   ...new ObjectConstructor("Logesh", "B", 27, "Pondicherry"),
//   ...new ObjectConstructor2("toyota", "innova"),
// };

// obj.sayMeTheBrand();

// // const person1 = new ObjectConstructor("Logesh", "B", 27, "Pondicherry");

// // console.log(person1.car.);
// // const a = new ObjectConstructor();
// // const b = new ObjectConstructor();

// const obj1 = {
//   name: "logesh",
//   age: 27,
// };

// const obj2 = {
//   name: "vignesh",
//   age: 28,
// };

// String.__proto__.isAGenZ = function () {
//   return this.age < 2010 && this.age > 2000 ? "Yes!" : "No";
// };

// console.dir(Object);
// console.dir(obj);
// console.dir(obj1);
// console.dir(obj2);

// ESM - ECMA Moduling
// import data from "./data.json" with { type: "json" };

// console.log(data);

// const a = {
//   method: () => {
//     console.log(this, globalThis);
//   },
// };

// console.dir(a.method(100, 120, 300));

// let arr = [123, 345, 567];
// arr = arr.forEach((val, index) => {
//   console.log(val);
//   return val * 2;
// });

// [{ name: "logi" }].map(() => console.log("Hello"));

// CODE EXERCISE:
// 1. Variable
// 2. Conditional Statements
// 3. Functions [Intermediate]
// 4. DOM basics

// BMI CALCULATOR
// BINJO - Movie Suggesung
