/*
    * Alerts
    * There are three types of alerts:
    * 1. alert() - Displays a message and an OK button
    * 2. confirm() - Displays a message with OK and Cancel buttons, returns true or false
    * 3. prompt() - Displays a message with a text input field and OK/Cancel buttons, returns the input value or null
    * window.alert(), window.confirm(), window.prompt() can also be used
    * differnce between alert and window.alert is that alert is a method of window object and can be called directly 
    * without window object

*/

// alert("This is an alert message!"); // Simple alert
/*
let userConfirmed = confirm("Do you want to proceed?"); // Confirmation dialog
console.log("User confirmed:", userConfirmed); // Logs true if OK is clicked, false if Cancel is clicked

let userName = prompt("Please enter your name:"); // Prompt for user input
console.log("User name:", userName); // Logs the entered name or null if Cancel is clicked

// Example usage of prompt with default value
let age = prompt("Please enter your age:", "18");
console.log("User age:", age); // Logs the entered age or null if Cancel is clicked

// window.alert("This is a window alert!"); // Using window object
let windowConfirmed = window.confirm("Do you want to continue?");
console.log("Window confirmed:", windowConfirmed);

let windowName = window.prompt("Enter your city:", "New York");
console.log("User city:", windowName);  // Logs the entered city or null if Cancel is clicked

*/

// Note: Alerts can be intrusive and disrupt user experience, so use them sparingly in production code.