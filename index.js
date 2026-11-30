// Alerts: alert("Your message here");     
// Window prompts: window.prompt("Enter your username"); this allows for bad way of user input. (very disruptive).


// type conversion = same as python, change datatype of value to another

let x = "35";
let y = "5";
let z = "";

x = Number(x);
y = String(y);
z = Boolean(z);

console.log(x, typeof x);
console.log(y, typeof y);
console.log(z, typeof z);

// const = variable that cant be changed
const PI = 3.14159; //for raw data like nums as consts it is good practice all caps

document.getElementById("mySubmit").onclick = function(){
    let radius = document.getElementById("myText").value;
    radius = Number(radius);
    let circumference = 2 * PI * radius;
    document.getElementById("myH3").textContent = circumference.toFixed(1) + "cm";
    if (isNaN(radius)){
        document.getElementById("myH3").textContent = "Invalid radius...";
    }
}

// COUNTER:
const decreaseBtn = document.getElementById("decreaseBtn");
const resetBtn = document.getElementById("resetBtn");
const increaseBtn = document.getElementById("increaseBtn");
const countLabel = document.getElementById("countLabel");
let count = 0;

increaseBtn.onclick = function(){
    count++; //increments count by 1.
    countLabel.textContent = count;
}
decreaseBtn.onclick = function(){
    count--; //increments count by 1.
    countLabel.textContent = count;
}
resetBtn.onclick = function(){
    count = 0; //increments count by 1.
    countLabel.textContent = count;
}

// Math = built-in object that provides a collection of properties and methods

console.log(Math.PI);
console.log(Math.E);

let a = 3.21;
let d = 56.7
let b;
b = Math.round(b);

console.log(b, typeof b);

console.log(d, typeof d);
d = Math.floor(d);
console.log(d, typeof d); // This was called again so I can see how floor affects it.
// d = Math.trunc(d); -> truncates
// d = Math.pow(x, y); -> x^y
// d = Math.sqrt(x);
// d = Math.log(x); base e by default
// d = Math.sin(x)
// d = Math.cos(x)
// d = Math.tan(x)
// d = Math.abs(x); This gives the absolute value 
// d = Math.sign(x); returns the sign of the value
// d = Math

let mathmax = Math.max(x, y, z); //returns the maximum value.

function logBase(base, value) {
  return Math.log(value) / Math.log(base);
}

console.log(logBase(2, 8));    // Returns 3
console.log(logBase(10, 100)); // Returns 2

//  euler's number

// Used for most front-end...
// There are a lot of like other languages built on top of it, like you might have heard of TS. 
// 0.3 + 0.6 = 0.899999999999 due to issue with binary number addition.
// this is from an issue (or just the way it works) with the way binary numbers are stored. 

// RNG------

let max = 200;
let min = 50;
let randomNum = Math.floor(Math.random() * (max - min)) + min;

console.log(randomNum);

const randButton = document.getElementById("randButton");
const randLabel1 = document.getElementById("randLabel1");
const randLabel2 = document.getElementById("randLabel2");
const randLabel3 = document.getElementById("randLabel3");
const randMin = 1;
const randMax = 6;
let randomNum1;
let randomNum2;
let randomNum3;

randButton.onclick = function(){
    randomNum1 = Math.floor(Math.random() * (randMax)) + randMin;
    randLabel1.textContent = randomNum1;
    randomNum2 = Math.floor(Math.random() * (randMax)) + randMin;
    randLabel2.textContent = randomNum2;
    randomNum3 = Math.floor(Math.random() * (randMax)) + randMin;
    randLabel3.textContent = randomNum3;
    
    
    // if statements:
    if (randomNum1 == randomNum2 == randomNum3) {
        console.log("Rolled equal");
    } else if (randomNum1 == randomNum2 || randomNum2 == randomNum3 || randomNum1 == randomNum3) {
        console.log("At least 2 are equal");
    } else {
        console.log("No luck");
    }
}

// checked property
const radioVideoSubmitButton = document.getElementById("formatButton");
const hyraxCheckBox = document.getElementById("hyraxCheckBox");
const radioBtn = document.getElementById("radioBtn");
const videoBtn = document.getElementById("videoBtn");
const radVidResult = document.getElementById("radVidResult");
const HyraxResult = document.getElementById("HyraxResult");

radioVideoSubmitButton.onclick = function(){
    if(hyraxCheckBox.checked){
        HyraxResult.textContent = "You are right! Hyraxes...";
    }
    else{
        HyraxResult.textContent = "You are wrong! Hyraxes...";
    }
    if(radioBtn.checked){
        radVidResult.textContent = "You are listening to radio.";
    } else if(videoBtn.checked){
        radVidResult.textContent = "You are watching video.";
    } else{
        radVidResult.textContent = "No media format selected. Radio/Video?";
    }
}

// ternary operator = a shorcut to if{} and else{} statements
//                    helps to assign a variable based on a condition
//                    condition ? codeIfTrue : codeIfFalse;

let age = 21;
let message = age >= 18 ? "Youre an adult!" : "You're not an adult";
console.log(message);
 
let time = 16;
let greeting = time < 12 ? "Good morning!" : "Good afternoon!";
console.log(greeting);
// greeting becomes either good morning or good afternoon...   

// switch = efficient replacement to many else if statements:

let day = 1;

switch(day){
    case 1:
        console.log("It is Monday");
        break; // break breaks out of the switch. This way the rest of the cases are not executed.
    case 2:
        console.log("It is Tuesday");
        break;
    case 3:
        console.log("It is Tuesday");
        break;
    case 4:
        console.log("It is Tuesday");
        break;
    case 5:
        console.log("It is Tuesday");
        break;
    case 6:
        console.log("It is Tuesday");
        break;
    case 7:
        console.log("It is Tuesday");
        break;
    default:
        console.log(`Custom day: ${day}`);
}

let testScore = 92;
let AlevelGrade;

switch(true){
    case testScore >= 90:
        AlevelGrade = "A*";
        break;
    case testScore >= 80:
        AlevelGrade = "A";
        break;
    case testScore >= 70:
        AlevelGrade = "B";
        break;
    case testScore >= 70:
        AlevelGrade = "B";
        break;
    default:
        AlevelGrade = "F";
}

console.log(`A-level grade: ${AlevelGrade}`);

// string method = allows you to manipulate and work with text (strings)

let username = "   ABCDEFGCC   "
console.log(`username: ${username}`);
username = username.trim(); // removes whitespaces such as space at leading and trailing ends.
console.log(`username after no whitespaces: ${username}`);
console.log(`First char in username: ${username.charAt(0)}`); // same as username[0] in python  


console.log(`Index of C in username: ${username.indexOf("C")}`); // Logs the first ocurrence of "C" (0 is first index).
// username.lastIndexOf("C"); is last occurrence.

// username.firstIndexOf("C"); maybe? but first ocurrence already exists.
// counting how many cs there are:

console.log(`Length of username: ${username.length}`);
username = username.toLowerCase(); // there is also toUpperCase.
console.log(`Lowercase username: ${username}`);
username = username.repeat(3); // repeated 3 times

// str.trim()	                   : " Hello World " --> "Hello World"
// str.replace(/\s/g, '')	       : " Hello World " --> "HelloWorld"
// str.replace(/\s+/g, ' ').trim() : " Hello World " --> "Hello World"

if (username.startsWith(" ")){ // returns bool.
    console.log("Username starts with space");
} else{
    console.log("Username does not start with space");
}

let code = "123-456-789";
console.log(`Code before: ${code}`);
code = code.replaceAll("-", ""); // removes all "-" since it replaces them with nothing.
console.log(`Code after: ${code}`);
code = code.padStart(15, "a"); // pad start with a's until 15 characters were used up. theres also padEnd. 

// string slicing = creating a substring from a
//                  portion of another string.
//                  string.slice(start, end)

const fullName = "John Pork";

// non-dynamic method:
let firstName = fullName.slice(0, 4); // index 4 is fifth characher, but end is exclusive.
let lastName = fullName.slice(5, 10); // no index 10 but is fine because it is exclusive.
// also the ending index is not needed, so fullName.slice(5) is fine.
// firstChar = fullName.slice(0, 1);
// lastTwoChars = fullName.slice(-2);

// better method:
firstName = fullName.slice(0, fullName.indexOf(" "));
lastName = fullName.slice(fullName.indexOf(" ") + 1);

console.log(firstName + "-" + lastName + "-" + fullName);

// method Chaining = calling one method after another
//                   in one continuous line of code.


const methodChainInp = document.getElementById("methodChainInp");
const methodChainSubmit = document.getElementById("methodChainSubmit");
const methodChainResult = document.getElementById("methodChainResult");

methodChainSubmit.onclick = function(){
    let operateThis = methodChainInp.value;
    console.log(typeof(operateThis));
    // lil difficult to read but single line of code:
    operateThis = operateThis.trim().charAt(0).toUpperCase() + operateThis.trim().slice(1).toLowerCase();
    // operateThis is method chained until first letter is uppercase and rest are lowercase, and whitespaces at start and end removed.
    console.log(operateThis);
    methodChainResult.innerHTML = "Your username: <strong>" + operateThis + "</strong>";
    // .textContent makes this be treated as plaintext. 
    // .innerHTML makes this be treated as HTML content and so <strong> can be applied.
}

// logical operators:
//        - AND = &&
//        - OR = ||
//        - NOT = !
// Pretty much same in Python. 

let truth = true;
truth = !truth;
console.log(truth);

//   =   --> assignment operator
//   ==  --> comparison operator (compare if values are equal)
//   === --> strict equality operator (compare if values and datatype are equal)
//   !=  --> inequality operator.
//   !== --> strict inequality operator.

const E = 2.718281828459045;

if (E == "2.718281828459045"){
     console.log("That is e (not strict)");
    // does not care about data type
}
if (E === "2.718281828459045"){
     console.log("That is e (strict)");
    // cares about data type
} 
if (E !== "2.718281828459045"){
    console.log("That is strictly not e (data type)");
    // it has to both not be equal and be a different data type.
} 
// != is same but also ignores data type.

// this is the structure of a while loop:
while(false){
    console.log("while loop")
} // never entered though.


// do while loop:
do{
   console.log("This code will always run at least once"); 
} while(false);

// this is the structure of for loops:
for(let i = 0; i < 10; i+=2){
    console.log(i);
}

for(let i=1; i<=20; i++){
    if (i == 13){
        continue;
        // continue; skips the iteration.
    }
    console.log(i);
    // break; exits the loop entirely.
}

// for loop cool:
let numbers = [];

for (let i = 0; i <= 100; i++) {
    numbers[i] = true;
}
for (let i = 2; i * i <= 100; i++) {
    if (numbers[i]) {
        for (let j = i * i; j <= 100; j += i) {
            numbers[j] = false;
        }
    }
}


// isNan(guess); returns true if guess variable is not a number.
// for example it is useful for type conversions, such as Number(guess) which might have been a character string before.

// Functions:
// arguments = passed into function
// paramenters = what the function takes in.
function printTwo(message){ // parameter.
    console.log(message);
    // wow print like in python.
    // however in js, there is already a function called print
    // this actually tries to get the computer to connect to a printer
    // and starts up the printing process
    // so this cannot be called print like i originally did but something else
    // like printTwo
}

printTwo("Ece secen ece secen ece secen ece secen ece secen");

console.log("PRIME NUMBERS:");
for (let i = 2; i <= 100; i++) {
    if (numbers[i]) {
        printTwo(i); // argument.
    }
}

function isPrime(num){
    primeFlag = true;
    for(let i = 2; i <= num ** 0.5; i++){
        if (num%i == 0){
            primeFlag = false;
            break;
        }
    }
    return primeFlag;
}
numPrime = 7;
printTwo(numPrime + " is prime: " + isPrime(5));

// variable scope = where the variable is recognised and accessible (local vs global)
// no example needed, same as in python.

const tempConverterTxt = document.getElementById("tempConverterTxt");
const toFahrenheit = document.getElementById("toFahrenheit");
const toCelsius = document.getElementById("toCelsius");
const convertResult = document.getElementById("convertResult");

function convert(){
    if(toFahrenheit.checked){
        temp = Number(tempConverterTxt.value);
        temp = temp * 9 / 5 + 32;
        convertResult.textContent = temp.toFixed(1) + "°F"; // toFixed(1) rounded to 1 decimal point result.
    } else if(toCelsius.checked){
        temp = Number(tempConverterTxt.value);
        temp = (temp - 32) * (5/9);
        convertResult.textContent = temp.toFixed(1) + "°C";
    } else{
        convertResult.textContent = "Select a unit";
    }
}

// Arrays:

let fruits = ["apple", "orange", "banana"];

console.log(fruits[0]);

fruits.push("coconut"); //adds to last index
fruits.pop(); //removes the last element
fruits.unshift("mango"); // adds as first element
fruits.shift(); // removes first element

let numOfFruits = fruits.length;
console.log(numOfFruits);

const FruitTextBox = document.getElementById("FruitTextBox");
const fruitAddBtn = document.getElementById("fruitAddBtn");
const fruitRemoveBtn = document.getElementById("fruitRemoveBtn");
const FruitReact = document.getElementById("FruitReact");
const FruitArray = document.getElementById("FruitArray");

function addFruit(){
    let fruitAdd = FruitTextBox.value;
    if(fruitAdd.length == 0){
        FruitReact.textContent =  "Enter a fruit to add it!";
    } else{
        fruits.push(fruitAdd);
        FruitReact.textContent = fruitAdd + " added!";
        let Fruits = fruits[0];
        for(let i = 1; i < fruits.length; i++){
            Fruits += ", " + fruits[i];
        }
        FruitArray.textContent = Fruits;
        
    }
}
function removeFruit(){
    if(fruits.length == 0){
        FruitReact.textContent = "Cannot remove any fruits anymore";
    } else{
        let fruitRemoved = fruits[fruits.length-1];
        fruits.pop();
        FruitReact.textContent = fruitRemoved + " removed...";
        if(fruits.length == 0){
            FruitArray.textContent = "No fruits!";
        } else{
            let Fruits = fruits[0];
            for(let i = 1; i < fruits.length; i++){
                Fruits += ", " + fruits[i];
            }
            FruitArray.textContent = Fruits;
        }
    }
}

//More efficient method of iterating through the list:
for(let fruit of fruits){
    FruitArray.textContent += fruit + ", ";
}
FruitArray.textContent = FruitArray.textContent.slice(0, FruitArray.textContent.length - 2);

// fruits.indexOf("Banana"); returns the index of the item searched for. if not found, returns -1. 
// fruits.sort().reverse(); sort() sorts alphabetically. reverse() reverses it.

// spread = allows an iterable such as an array or string to be expanded into separate elements.
// ie unpacks the variable


let nums = [1, 2, 3, 4, 5];
let maximum = Math.max(...numbers); // ... is the spread operator, it allows for Math.max() to be used since it makes array into individual elements.

console.log(maximum);

let letters = [...username]; // creates array of characters taken from username declared earlier.
letters.join("-"); // makes it a string that has all elements of array and "-" between elements.
console.log(letters);


// shallow copy = different data structure but contains the same elements
// otherwise the two arrays for example would point to the same position in memory.


// rest parameter = (...rest) allows a function work with a variable numbe of arguments
//                  By bundling them into an array

// spread = expands an array into separate elements.
// rest = bundles separate elements into an array.

function openFridge(...foods){
    console.log(foods); // shows array created from the foods
    console.log(...foods); // rest parameter and then spread operator...
}

const food1 = "pizza";
const food2 = "redbulla";
const food3 = "burgir";
const food4 = "sushi";
const food5 = "doner kebab";

openFridge(food1, food2, food3, food4, food5);
