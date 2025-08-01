// VARIABLES!!
// defining variables
var variableName1 = 'Welcome to Var (Variables)!'
let variableName2 = 'Welcome to let!';
// let has scope, while var doesnt - let is preferred.
const variableName3 = 'Welcome to const!'
const _name = 'JohnDoe'
const $name = 'JohnDoe1' // anything else at the beginning would break. only $ and _ 

// const is a type assigned to data that values will not and cannot change throughout the whole script. 
console.log(variableName1);

// const can change after declaring it
variableName1 = 'Hello!'

// if we try with const we'd break the code!! script.js:10 Uncaught TypeError: Assignment to constant variable.

// Identifiers
//----------------------------------------------------
// - Name must be unique - Uncaught SyntaxError: Identifier 'variableName1' has already been declared 
// - Name of the identifier should not be any reserved javascript keyword for example, cannot declare const let - Uncaught SyntaxError: let is disallowed as a lexically bound name
//----------------------------------------------------
console.log(variableName1);
console.log(variableName2);
console.log(variableName3);
console.log(_name);
console.log($name);


/* DATA TYPES!! 
- Strings : "Any letters"
- Numbers : Numbers
- Booleans : True or false
- null : Null
- undefined : Undefined
- Object : Its the most important data type and forms the building blocks of modern JS
- Symbol : rarely used */


// string with single quotes
const singleQuote = 'single quotes';
console.log(singleQuote);

// string with double quotes 
const doubleQuotes = "double quotes";
console.log(doubleQuotes);

// no difference between double or single strings

// string with backticks - complex string - Used for dynamic.
const backticks = `backticks`;
const name1 = 'Jane';
console.log(backticks);

// provide extended functionality, they allow us to embed variables and expressions into a string by wrapping them by $ then {}
const complexString = `Hello, ${name1}, Welcome!`
console.log(complexString);

// when would we use this? Lets say someone is logging in, we'd use it for it. 
const logic = `2+2` // would print out 2+2
const complexLogic = `${2+2}` // would print out 4 - complex logic - BOM!!
console.log(logic);
console.log(typeof complexLogic); // gives the data type - String
console.log(complexLogic);


// Numbers
const wholeNumber = 5; // int
const decimalNumber = 0.5; // float (decimal)

console.log(wholeNumber);
console.log(decimalNumber);
console.log(typeof decimalNumber, typeof decimalNumber);

// Operations for numbers
const firstNumber = 5;
const secondNumber = 10;
const add = firstNumber + secondNumber ;
const sub = firstNumber - secondNumber ;
const mult = firstNumber * secondNumber ;
const div = firstNumber / secondNumber ;
console.log(add);
console.log(sub);
console.log(mult);
console.log(div);


// NaN - Not a Number! Computational Error.
const string = "Hello";
const thirdNumber = 5
const nan = string / secondNumber ;
console.log(nan);
console.log(typeof nan); // number!? :eye: in computing nan is a numeric data type but its value cannot be represented using actual numbers.


// booleans (T or F ONLY!)
const isCool = true; // yes, correct, 1
const isLame = false; // no, incorrect, 0
console.log(isCool);
console.log(typeof isCool); // boolean
console.log(isLame);
console.log(typeof isLame); // boolean

if(isCool){
    console.log('Hi man, you\'re cool')
    // OR if you dont want to use the "\" to skip the '
    // You can use "" instead of ''
    console.log("Hi man, you're cool")
}else {
    console.log('oh.. hi...')
}

// boolean comparison
const age = 20;
// is age larger than 20?
console.log(age < 21); // false
console.log(age > 21); // true


// null 
null // seperate type of its own
let age1 = null; // initialized as null because we didnt know the value of age yet. 
console.log(typeof age1); // object - null is type of object (bug in java script language)
age1 = 21
console.log(age1); // age is unknown or empty


// undefined - value is not assigned, even if its declared
let x; // unassigned 
let y = undefined; // not recommended though.
console.log(x); // undefined
console.log(y); // undefined
console.log(typeof x); // undefined
console.log(typeof y); // undefined

// OBJECTS!!!!!!!!!!!!!!!
// all other types are primative, except object, object is special.
// used to store collection of data in more complex intities. 
// objects in their simplest forms are used to group variables

const person = {
    name: 'John',
    age: 25,
}

// Dot notation
console.log(person)
console.log(typeof person) // Object
console.log(person.name)
console.log(typeof person.name) // String
console.log(person.age)
console.log(typeof person.age) // Number

// Array
const arr = [1,2,3,4];
console.log(arr); // object - (4) [1, 2, 3, 4]

// Date
const date = new Date();
console.log(date); // object - Thu Jul 31 2025 22:15:31 GMT-0500 (Central Daylight Time)




// Statically types - languages where each variable or expression type is already known at compile time. 
// if we declare a variable as a number, IT MUST stay as number in C for example
// Dynamically Typed - they can receive different data types over time, in javascript its writted in dynamically typed language. since we use const for example. not int like in c

// Statically typed
let message = 'hello, world!';
console.log(message);
console.log(typeof message); // String

message = 5; 
console.log(message);
console.log(typeof message); // number