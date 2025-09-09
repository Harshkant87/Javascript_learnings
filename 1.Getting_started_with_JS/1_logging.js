/*
    * Logging in JavaScript
    * This script demonstrates different logging methods in JavaScript.
    * Author: Harsh Kant
    * Date: 2025-09-04
    * 
    * Logging Methods:
    * 1. console.log() - General logging
    * 2. console.info() - Informational messages
    * 3. console.warn() - Warning messages
    * 4. console.error() - Error messages
    * 
    * Usage:
    * Run this script in a JavaScript environment (like a web browser console or Node.js)
    * to see the different types of log messages.

*/

console.log("Hello, World!"); // Basic logging
console.info("This is an informational message."); // Informational logging
console.warn("This is a warning message."); // Warning logging
console.error("This is an error message."); // Error logging

// print values of variables
let name = "Harsh Kant";
let age = 25;
console.log("Name:", name, "Age:", age);
console.info(`User Info - Name: ${name}, Age: ${age}`);
console.warn("Make sure to keep your personal information safe.");
console.error("Failed to load user data!");

//placeholders in logging
console.log("My name is %s and I am %d years old.", name, age);
console.info("User Info - Name: %s, Age: %d", name, age);
console.warn("Warning: %s might be too young!", name);
console.error("Error: Unable to fetch data for user %s!", name);

// Logging objects
console.log({ name: name, age: age });

/*
//Logging html elements
console.log(document.body); // Logs the body element of the HTML document
console.dir(document.body); // Displays an interactive list of the properties of the body element   
console.table([{ name: "Harsh", age: 25 }, { name: "Alice", age: 30 }]); // Displays data in a table format
*/
