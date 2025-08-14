// functions
// a block of code that performs a task

console.log('this is a built in function');

// function declaration (defining a function)
function square(number) { // number here is a parameter
    console.log("function was executed");
    return number * number
}

// function call (Invokign/executing a function)
const result = square(5);
console.log(result);


// a function declaration
function sayHi(name) {
    // statements 
    // only advantage over arrow function is that it has access to 
    // "this" keyword
    console.log(`Hi, ${name}`);
}

sayHi('Joe');
sayHi('Jane');

// every function returns undefined unless specified.

function add(a, b) {
    // return "RETURNED"; // this will stop the function. return stops the function!! only the first one is executed.
    return a + b;
}
const sum = add(2,2);
console.log(sum);


function test(){
    console.log(1);
    return true;
    console.log(2);
    return false;
    console.log(3);
}

const bool = test();
console.log(bool); // prints true



// a function expression 
// annonynous function - function that has no name
const asd = function (params) {
    // statements
}


// an arrow function expression
// shorter syntax for writing function expressions
const squaring = (number) => { // doest not create its own this value
    return number * number; 
}

const results = square(5);
console.log(results); // 25

// we can also write it like that if it only has return value
const squares = (number) => number * number
const resultss = square(5);
console.log(resultss); // 25



const addition = (a,b) => a + b // if two params, need ()
const additive = addition(5,10);
console.log(additive);