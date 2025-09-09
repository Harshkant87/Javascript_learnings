/*

    * Variables in JavaScript
    * This script demonstrates how to declare and use variables in JavaScript.
    * Difference between var, let, and const keywords are 
    * 
    | Feature       | `var`                            | `let`                 | `const`               |
    | ------------- | -------------------------------- | --------------------- | --------------------- |
    | Scope         | Function / Global                | Block                 | Block                 |
    | Hoisting      | Yes (initialized as `undefined`) | Yes (TDZ)             | Yes (TDZ)             |
    | Redeclaration |  Allowed                         |  Not allowed          |  Not allowed          |
    | Reassignment  |  Allowed                         |  Allowed              |  Not allowed          |
    | Best for      | Legacy code                      | Variables that change | Constants, references |

    * Use const by default.
    * Use let if you know the variable’s value will change.
    * Avoid var unless working with old codebases.

*/

var oldVariable = "I am an old variable"; // Old way to declare a variable (function-scoped)
let newVariable = "I am a new variable";
const constantVariable = "I am a constant variable"; // Constant variable (block-scoped)

console.log(oldVariable); // Output: I am an old variable
console.log(newVariable); // Output: I am a new variable
console.log(constantVariable); // Output: I am a constant variable

// Reassigning values
oldVariable = "I have been changed";
newVariable = "I have also been changed";
// constantVariable = "Trying to change"; // This will throw an error

console.log(oldVariable); // Output: I have been changed
console.log(newVariable); // Output: I have also been changed

// types of variables
let myString = "Hello, World!"; // String
let myNumber = 42; // Number
let myBoolean = true; // Boolean
let myArray = [1, 2, 3, 4, 5]; // Array
let myObject = { name: "Harsh", age: 25 }; // Object
let myUndefined; // Undefined
let myNull = null; // Null
let myFloat = 3.14; // Float
let myBigInt = 9007199254740991n; // BigInt
let myDouble = 0.1 + 0.2; // Double

console.log("String:", myString);
console.log("Number:", myNumber);
console.log("Boolean:", myBoolean);
console.log("Array:", myArray);
console.log("Object:", myObject);
console.log("Undefined:", myUndefined);
console.log("Null:", myNull);
console.log("Float:", myFloat);
console.log("BigInt:", myBigInt);
console.log("Double (0.1 + 0.2):", myDouble); // Note: This will show a precision issue
console.log("Array element at index 2:", myArray[2]); // Accessing array element

// special values
let infinityValue = Infinity; // Represents infinity
let negativeInfinityValue = -Infinity; // Represents negative infinity
let notANumberValue = NaN; // Represents Not-a-Number
let negativeZeroValue = -0; // Represents negative zero
let positiveZeroValue = 0; // Represents positive zero
let maxIntegerValue = Number.MAX_SAFE_INTEGER; // Maximum safe integer
let minIntegerValue = Number.MIN_SAFE_INTEGER; // Minimum safe integer
let maxValue = Number.MAX_VALUE; // Maximum numeric value
let minValue = Number.MIN_VALUE; // Minimum positive numeric value
let epsilonValue = Number.EPSILON; // Smallest difference between two representable numbers

console.log("Infinity:", infinityValue);
console.log("Negative Infinity:", negativeInfinityValue);
console.log("NaN (Not-a-Number):", notANumberValue);
console.log("Negative Zero:", negativeZeroValue);
console.log("Positive Zero:", positiveZeroValue);
console.log("Max Safe Integer:", maxIntegerValue);
console.log("Min Safe Integer:", minIntegerValue);
console.log("Max Value:", maxValue);
console.log("Min Value:", minValue);
console.log("Epsilon Value:", epsilonValue);


