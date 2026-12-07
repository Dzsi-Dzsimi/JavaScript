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
    let primeFlag = true;
    for(let i = 2; i <= num ** 0.5; i++){
        if (num%i == 0){
            primeFlag = false;
            break;
        }
    }
    return primeFlag;
}
let numPrime = 7;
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

function getFood(...foods){
    return foods;
}
const foods = getFood(food1, food2, food3, food4, food5);
console.log(foods);
console.log(foods.join(" "));
// .join(parameter) joins the list with the parameter in between them. 


// Dice rolling game:
// assets: dices. each of the dices were generated by claude.

// --------------------- DICE PROGRAM: ----------------------
function rollDice(){
    const dicesCount = document.getElementById("dicesCount");
    dicesCount.value > 6 ? dicesCount.value = 6 : dicesCount.value < 1 ? dicesCount.value = 1 : dicesCount.value = dicesCount.value;
    // ternary operator very very useful. The 
    let numOfDice = dicesCount.value;
    const diceResult = document.getElementById("diceResult");
    const diceImages = document.getElementById("diceImages");
    const values = [];
    const images = [];
    for(let i = 0; i < numOfDice; i++){
        const value = Math.floor(Math.random() * 6) + 1;
        values.push(value);
        images.push(`<img src="./assets/dice-images/dice_${value}.png" width="100px" alt="Dice: ${value}">`);
    }
    diceResult.textContent = "dice: " + values.join(", ");
    diceImages.innerHTML = images.join('');
} 

// callback = a function that is passed as an argument
//            to another function.

//            used to handle asynchronous operations:
//            1. Reading a file
//            2. Network requests
//            3. Interacting with databases
// When other project is done, call this next.

helloCallback(goodbye); // adding () invokes it right away.
goodbye();
// A callback:
function helloCallback(callback){
    console.log("hello!");
    callback();
}
function goodbye(){
    console.log("goodbye!")
}
function sum(callback, x, y){
    let z = x + y;
    callback(z);
}
function outResult(z){
    console.log(`The result of the calculation is: ${z}`);
} // this is called as callback within the sum. 
// subaddressing.

function displayPageCallbacks(z){
    document.getElementById("myCallbackId").textContent += "Sum acquired from callback: " + z + "\n";
    console.log("sum acquired from callback: "+ z);
} // Document uses callbacks.

sum(displayPageCallbacks, 1, 3);

// forEach() = method used to iterate over the elements of an array
//            and apply a specified function (callback) to each element.

//array.forEach(callback)

let numbers2 = [1, 2, 3, 4, 5];
function display(element){
    document.getElementById("myCallbackId").textContent += element + " ";
}

function square(element, index, array){
    array[index] = Math.pow(element, 2);
} // their order matters as parameters, not the names (element could be anything).

numbers2.forEach(display);


function capitalise(element, index, array){
    array[index] = element.charAt(0).toUpperCase() + element.slice(1);
}

// .map() = accepts a callback and applies that function
//  to each element of an array, then return a new array.

const numbers3 = [1, 2, 3, 5, 4];
const squares = numbers.map(square);
const cubes = numbers.map(cube);

console.log(numbers3)

function square2(element){
    return Math.pow(element, 2);
}

function cube(element){
    return Math.pow(element, 3)
}

const students = ["John", "Tim", "Marvin"];

function uppercase(element){
    return element.toUpperCase();
}
const studentsUpper = students.map(uppercase);

// .filter() = creates a new aray by filtering
//              out elements.

let numbers4 = [1, 2, 3, 4, 5, 6, 7];

let evenNums = numbers4.filter(isEven);
let oddNums = numbers4.filter(isOdd);
// array made of even numbers, array made of odd numbers

function isEven(element){
    return element % 2 === 0;
}
function isOdd(element){
    return element % 2 !== 0;
}

// .reduce() = reduce the elements of an array to a single value.

const prices = [5, 30, 10, 25, 15, 20];

const total = prices.reduce(sum2);
console.log(`£${total}`)

function sum2(accumulator, element){
    return accumulator + element;
}

// function declaration = creating a reusable block of code for a specific task.

// function expressions = a way to define functions as values or variables.

function hellow(){
    console.log("Hello");
} // function declaration.

const Hello = function(){
    console.log("Hello");
} // function expression.

hellow();
Hello();

setTimeout(Hello, 3000); // setTimeout(callback, time in milliseconds)

setTimeout(function(){
    console.log("Hellow");
}, 3000);

const numbers5 = [1, 2, 3, 4, 5, 6];
const squares2 = numbers.map(function(element){return Math.pow(element, 2)});

// function expressions are also used in:
// - Callbacks in asynchronous operations
// - Higher-Order Functions
// - Closures
// - Event Listeners

// arrow functions = a concise way to write function expressions
//                   good for simple functions that you use only once
//                   (parameters) => some code.

// Instead of:
function apple(){
    console.log("Apple");
}
// we can do:
const Apple = (name) => {console.log("Apple " + name); console.log("What's up")}; // enclose in a set of curly braces for multiple instructions of code.

apple();
apple("idk");

setTimeout(() => console.log("setTimeout Arrow functions!"), 3000);

// const squares = numbers.map((element) => Math.pow(element, 2));

// object = a collection of related properties and/or methods. 
//          Can represent real world objects (people, products, places)
//          object = {key:value, function()} 

const person1 = {
    firstName: "Spongebob",
    lastName: "Squarepants",
    age: 30,
    isEmployed: true,
    sayHello: function(){console.log(`Hi! I am ${this.firstName}!`)}
}//this. does not work with arrow functions.
const person2 = {
    firstName: "Patrick",
    lastName: "Star",
    age: 42,
    isEmployed: false,
}

console.log(person1.firstName);
console.log(person1.lastName);
console.log(person1.age);
console.log(person1.isEmployed);
person1.sayHello();

console.log(person2.firstName);
console.log(person2.lastName);
console.log(person2.age);
console.log(person2.isEmployed);

// this = reference to the object where THIS is used
//        (The object depends on the immediate context)
//       person.name= this.name

// shown in earlier example of this.firstName. DOES NOT WORK WITH => functions. 

// constructor = special method for defining the 
//               properties and methods of objects

function Car(make, model, year, color){
    this.make = make;
    this.model = model;
    this.year = year;
    this.color = color;
    this.drive = function(){console.log(`Driving the ${this.model}`)}
}
const car1 = new Car("Ford", "Mustang", 2024, "red");

console.log(car1.make);

const car2 = new Car("DaBabyMobile", "Made","2011", "brown probably");

// class = (ES6 feature) provides a structured and cleaner way to 
//          work with objects compared to traditional constructor function
//          ex. static keywork, encapsulation, inheritance.

class Product{
    constructor(name, price){
        this.name = name;
        this.price = price;
    }

  displayProduct(){
    console.log(`Product: ${this.name}`);
    console.log(`Price: £${this.price}`)
  }
}

const product1 = new Product("Apples", 2.99);

product1.displayProduct();

//static = keyword that defines properties or methods that belong 
//         to a class itself rather than the objects created 
//         from that class (class owns anything static, not the objects)

class MathUtil{
    static PI = 3.14159;
    static o = 45;   
    static getCircumference(radius){
        return radius * 2 * this.PI;
    }
}

console.log(MathUtil.PI); // Do not need to create an object to use this property.
console.log(MathUtil.getCircumference(3.5));

class User{
    static userCount = 0;
    constructor(username){
        this.username = username;
        User.userCount++;
    }
    static getUserCount(){
        console.log(`There are ${User.userCount}`)
    }
}

const user1 = new User("Amb");
const user2 = new User("cheuk wing lung");
const user3 = new User("Ann");

User.getUserCount();

// inheritance. = allows a new class to inherit properties and methods
//                from an existing class (parent -> child)
//                helps with code reusability.

class Animal{
    alive = true;
    animalType = "Animal";
    eat(){
        console.log(`This ${this.animalType} is eating.`)
    }
    constructor(){

    }
}
class Rabbit extends Animal{
    animalType = "rabbit";
    run(){
        console.log(`This ${this.animalType} is running.`)
    } // not all animals can run.
    // this is a new method within the child node that the parent node cannot access.
}

const rabbit = new Rabbit();
rabbit.eat();


// super = keyword used in classes to call the constructor or
//         access the properties and methods of a parent (superclass)
//         this = this object.
//         super = the parent.

/** 
 * previously made classes:
class Animal{
    alive = true;
    animalType = "Animal";

    eat(){
        console.log(`This ${this.animalType} is eating.`)
    }
    constructor(){
    
    }
}
class Rabbit extends Animal{
    animalType = "rabbit";
    run(){
        console.log(`This ${this.animalType} is running.`)
    } // not all animals can run.
    // this is a new method within the child node that the parent node cannot access.
}
*/

class Animal2{
    constructor(name, age){
        this.name = name;
        this.age = age;
    } // properties shared in common can be used in constructor.
    move(speed){
        console.log(`The ${this.name} moves at a speed of ${speed}mph`);
    }
}

class Fish extends Animal2{
    animalType = "Fish";
    constructor(name, age, swimSpeed){
        super(name, age); // needed because constructor must also call constructor of parent.
        // this.name = name;
        // this.age = age;
        this.runSpeed = swimSpeed;
    }
    swim(){
        console.log(`This ${this.name} can run`);
        super.move(); //calls a method of parent node.
    }
}

// getter = special method that makes a property readable
// setter = special method that makes a property writeable

// validate and modify a value when reading/writing a property.

class Rectangle{
    constructor(width, height){
        this.width = width;
        this.height = height;
    }

    set width(newWidth){
        if(newWidth > 0){
            this._width = newWidth;
        } // _ is for private property.
        else{
            console.error("Width must be positive.");
        }
    }
    set height(newHeight){
        if(newHeight > 0){
            this._height = newHeight;
        } // _ is for private property.
        else{
            console.error("Height must be positive.");
        }
    }

    get width(){
        return this._width.toFixed(1); //toFixed is for 1 decimal place.
    }
    get height(){
        return this._height.toFixed(1);
    }

    get area(){
        return this._width * this._height.toFixed(1);
    } // even though we did not define area, we can get it.
}
const rectangle = new Rectangle(4, 5);

console.log(rectangle.area); //we can access as if it was a property.
// setters are for input validation.

class Person{
    constructor(firstName, lastName, age){
        this.firstName = firstName;
        this.lastName = lastName;
        this.age = age;
    }
    set firstName(newFirstName){
        if(typeof newFirstName === "string" && newFirstName.length > 0){
            this._firstName = newFirstName;
        }
        else{
            console.error("First name must be a non-empty string!!");
        }
    }
    set lastName(newLastName){
        if(typeof newLastName === "string" && newLastName.length > 0){
            this._lastName = newLastName;
        }
        else{
            console.error("Surname must be a non-empty string!!");
        }
    }
    set age(newAge){
        if(typeof newAge === "number" && newAge >= 0){
            this._age = newAge;
        }
        else{
            console.error("Invalid age!!");
        }
    }
    // getters now needed to access the properties.

    get firstName(){
        return this._firstName;
    }

    get lastName(){
        return this._lastName;
    }
    get fullName(){
        return this._firstName + this._lastName;
    }

}

const APerson = new Person("Spongebob", "SquarePants", 45);
console.log(`getter: ${APerson.firstName}`);
console.log(`getting fullName: ${APerson.fullName}`);

// destructuring = extracting values from arrays and objects.
//                 then assigning them to variables in a convenient way.
//                 [] = array destructuring.
//                 {} = object destructuring.

// SWAP VALUE OF TWO VARIABLES:
let a1 = 1;
let b1 = 2;

[a1, b1] = [b1, a1];

// SWAP 2 ELEMENTS IN AN ARRAY:

const colors = ["red", "green", "blue", "black", "white"];

[colors[0], colors[1]] = [colors[1], colors[0]] // swaps array positions of index 0 and 1.

// ASSIGN ARRAY ELEMENTS TO VARIABLES
const [firstColor, secondColor, thirdColor, ...extraColors] = colors;
// firstColor is first element of array...
console.log(`First element: ${firstColor}`);
console.log(`Second element: ${secondColor}`);
console.log(`Third element: ${thirdColor}`);
console.log(`Remaining elements: ${extraColors}`);

// EXTRACT VALUES FROM OBJECTS

const individual1 = {
    firstName: "Annelies",
    lastName: "Siddre",
    age: 30,
    job: "Unemployed",
}
const {firstName1, lastName1, age1, job1} = individual1;
console.log(firstName1);
console.log(lastName1);
console.log(age1);
console.log(job1);

// DESTRUCTURE IN FUNCTION PARAMETERS

function displayPerson({firstName, lastName, age, job}){
    console.log(`Destructure function first name: ${firstName}`);
}
displayPerson(individual1);

 // nested object = objects inside of other objects.
 //                 Allows you to represent more complex data structures
 //                 Child Object is enclosed by a Parent Object
 
 //                 Eg Person(Address{}, ContactInfo{})
 //                  ShoppingCart{Keyboard{}, Mouse{}, Monitor{}}

// Have to access the property within the object inside the object the same way as accessing the objectafter the dot
// person.address.city if address is an object.

// for(const property in person1.address){
//     console.log(person1.address);
// } if address was a person

const fruits1 = [{name: "apple", color: "red", calories: 95},
                 {name: "pineapple", color: "yellow", calories: 45},
                 {name: "banana", color: "yellow", calories: 105}];

//  filter() 
const yellowFruits = fruits.filter(fruit => fruit.color === "yellow");

// reduce()
const maxFruit = fruits.reduce((max, fruit) => fruit.calories > max.calories ? fruit : max);
console.log(maxFruit.calories);

// sort() = method used to sort elements of an array in place.
//          Sorts elements as strings in lexicographic ondragover, not alphabetical. 
//          lexicographic = alphabet + numbers + symbols as strings.

let fruits2 = ["apple", "orange", "banana", "coconut", "pineapple"];

fruits2.sort();

console.log(fruits2);

let numbers6 = [1, 10, 2, 9, 3, 8, 4, 7, 5, 6];
numbers.sort((a, b) => a - b);
console.log(numbers);

const peopleToSort = [{name: "spongebob", age: 30, gpa: 3.0},
                      {name: "patrick", age: 37, gpa: 1.5}, 
                      {name: "squidward", age: 51, gpa: 2.5},
                      {name: "sandy", age: 27, gpa: 4.0}]

peopleToSort.sort((a, b)=> a.age - b.age);
console.log(peopleToSort);
// localeCompare()

//Date Objects = objects that contain values that represent dates and times
//               These data objects can be changed and fomatted.

const date = new Date();

console.log(date.toLocaleDateString());

document.getElementById("dateShower").innerHTML = `<li>Date right now: <strong style="color: darkred;">${date.toLocaleDateString()}</strong></li>`;

const someDate = new Date("2024-01-02T12:00:00Z");

document.getElementById("dateShower").innerHTML += `<li>Date format in JS: <strong style="color: darkred;">${someDate}</strong></li>`;

const beginningOfTime = new Date(0);

document.getElementById("dateShower").innerHTML += `<li>Computer thinks this is start of time: <strong style="color: darkred;">${beginningOfTime}</strong></li>`;

const year = date.getFullYear();
const month = date.getMonth();
const dateDay = date.getDate();
const hour = date.getHours();

document.getElementById("dateShower").innerHTML += `<li>Year we're in: <strong style="color: darkred;">YR:${year}</strong>, Month we're in: <strong style="color: darkred;">MONTH:${month}</strong>, day we're in: <strong style="color: darkred;">${dateDay}th</strong>, hour page was opened: <strong style="color: darkred;">${hour}hrs</strong></li>`;

// closure = A function defined inside of another function, 
//           the inner function has access to the variables
//           and scope of the outer function.
//           Allows for private variables and state maintenance
//           Used a lot in JS frameworks like React, Vue, angular.

function outer(){
    let message = "Hola!"; // this variable is private and cannot be accessed outside of the function. 

    function inner(){
        console.log(message);
    }

    inner() // inner function can only be called within outer function. 
}
outer();

// setTimeout() = function in Javascript that allows you to schedule 
//                the execution of a function after an amount of time (milliseconds). 
//                Times are approximate (variables based on the workload of the JavaScript runtime env.)

//          setTimeout(callback, delay);

function timerEnded(){
    console.log("timer has ended...");
}

setTimeout(timerEnded, 3000); //3 seconds

const longCountDown = document.getElementById("longCountDown");
let longCounter = 301;

function oneSecPassed(){
    longCounter--;
    if (longCounter == 0){
        longCountDown.innerHTML = "<strong style='color: red;'>TIMER ENDED!</strong>";
    } else{
        longCountDown.textContent = "Countdown: " + longCounter + " seconds";
        setTimeout(oneSecPassed, 1000); // 1 sec to call it.
    }
}
oneSecPassed();
//works with anonymous functions as well...
setTimeout(function(){console.log("time2 has passed...");}, 3000);

// timeout can be deleted...
const timeoutworking = setTimeout(()=>console.log("timer if timeout actually happened"), 3000);

clearTimeout(timeoutworking);

let timeoutCounter = 0;
let timeoutStarter;

function startTimer(){
    if(timeoutStarter===undefined){ // cannot start multiple timers at same time.
         document.getElementById("timeoutTally").textContent = `Timeouts: ${timeoutCounter}# ... adding`
        timeoutStarter = setTimeout(() => {timeoutCounter++; document.getElementById("timeoutTally").textContent = `Timeouts: ${timeoutCounter}#`; timeoutStarter=undefined;}, 3000);
    } 
}
function clearTimerOUT(){
    document.getElementById("timeoutTally").textContent = `Timeouts: ${timeoutCounter}#`
    clearTimeout(timeoutStarter);
    timeoutStarter = undefined;
}
// make it undefined so that it can be checked whether a timer is currently running or not...

const stopwatchDisplay = document.getElementById("stopwatchDisplay");
let timer = null;
let startTime = 0;
let elapsedTime = 0;
let isRunning = true;


function stopwatchStart(){
        startTime = Date.now() - elapsedTime;
        timer = setInterval(stopwatchUpdate, 10);
        isRunning = true;
}
function stopwatchStop(){
        clearInterval(timer);
        elapsedTime = Date.now() - startTime;
        isRunning = false;
}
function stopwatchReset(){
    clearInterval(timer);
    startTime = 0;
    elapsedTime = 0;
    isRunning = false;
    stopwatchDisplay.textContent = "00:00:00:00";
}
function stopwatchUpdate(){
    const currentTime = Date.now();
    elapsedTime = currentTime - startTime;

    let hours = (Math.floor(elapsedTime / (1000 * 60 * 60))).toString().padStart(2, "0");
    let minutes = (Math.floor(elapsedTime / (1000 * 60) % 60)).toString().padStart(2, "0");
    let seconds = (Math.floor(elapsedTime / 1000 % 60)).toString().padStart(2, "0");
    let milliseconds = (Math.floor(elapsedTime % 1000 / 10)).toString().padStart(2, "0");
    stopwatchDisplay.textContent = `${hours}:${minutes}:${seconds}:${milliseconds}`;
}

document.getElementById("stopwatchStartBtn").addEventListener("click", stopwatchStart());
document.getElementById("stopwatchStopBtn").addEventListener("click", stopwatchStop());
document.getElementById("stopwatchResetBtn").addEventListener("click", stopwatchReset());


// ES6 Module = An external file that contains reusable code
//              that can be imported into other JavaScript file.
//              Write reusable code for many different apps.
//              can contain variables, classes, functions and more
//              introduced as part of  ECMAScript 1025 update

// NEED TO SET type to module in HTML file. :::: <script type="module" src="./index.js" defer></script>
// NEED export before each thing you wanna use in other file
// eg in the mathUtil file there is export const PI = 3.14159

//import {PI2, getCircumference, getArea, getVolume} from './mathUtil.js'; // {} - destructure can be seen here, interesting :)

// function returnImportReturns(value){
//     console.log(PI);
//     const circumference = getCircumference(value);
//     const area = getArea(value);
//     const volume = getVolume(value);
//     console.log(`${value}cm`);
//     console.log(`${circumference.toFixed(2)}cm`);
//     console.log(`${area.toFixed(2)}cm^2`);
//     console.log(`${volume.toFixed(2)}cm^3`);
// }

// returnImportReturns(12);

// synchronous = executes line by line consecutively in a sequential manner
//               code that waits for an operation to complete

// asynchronous = allows multiple operations ot be performed concurrently without waiting.
//                doesnt block the execution flow and allows the program to continue
//                (I/O operations, network requests, fetching data)
//                Handled with: callbacks, promises, async/await.

// for example setTimeout(callback, 300)
//with callbacks:
function func1(callback){
    setTimeout(() => {console.log("task 1"); callback()}, 3000);
}
function func2(){
    console.log("task 2");
    console.log("task 3");
    console.log("task 4");
}

func1(func2);

// Error = An object that is created to represent a problem that occurs
//         Occur often with user input or establishing a connection.

//console.lag("Hello"); uncaught type error
// THEY INTERRUPT NORMAL FLOW OF THE PROGRAM

// try { } = Encloses code that might potentially cause an error
// catch { } = Catch and handle any thrown Errors from try { }
// finally { } = (optional) Always executs. Used mostly for clean up
//               ex. close files, close connections, release resources
try{
    console.lag(x);
}
catch(error){
    console.log(error);
}
finally{
    // close files or connection or release resources.
    console.log("Will always get called...")
}

console.log("You have reached this point without errors!");

const errorResult = document.getElementById("errorResult");
const errorCalculate = document.getElementById("errorCalculate");

errorCalculate.addEventListener("click", errorDivision);

function errorDivision(){
    try{
        const dividend = Number(document.getElementById("errorNumeratorText").value);
        const divisor = Number(document.getElementById("errorDenominatorText").value);
        if (divisor == 0){
            throw new Error("You tried to divide by zero.");// makes new error object, with parameter being the error...
        } else if(isNaN(dividend) || isNaN(divisor)){
            throw new Error("Input was not a number.");
        }
        const result = (dividend / divisor).toFixed(2);
        errorResult.textContent = "Result of division: " + result;
    }
    catch(error){
        errorResult.innerHTML = `Wowwww so you really tried that :( ,,,, your error is here: <strong>${error}</strong>`;
    }
    finally{
        console.log("Calculate button was pressed...");
    }
}


// WOWOWW CALCULATOR:

