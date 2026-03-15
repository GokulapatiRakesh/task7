
// // Task 1 – Digital Clock (Real-Time Time Display)
// // Create a program that shows the current time every second.
// // Requirements:
// // Use Date() to get current time.
// // Print hours : minutes : seconds.
// // Update the time every 1 second using setInterval().
// // Task 1 – Digital Clock (Real-Time Time Display)

setInterval(() => {

    let date1 = new Date();

    let hours = date1.getHours();
    let minutes = date1.getMinutes();
    let seconds = date1.getSeconds();

    console.log(hours + ":" + minutes + ":" + seconds);

}, 1000);

// // Output
// // 10:30:45
// // 10:30:46
// // 10:30:47

// // Task 2 – Age Calculator
// // Create a program that calculates user age.
// // Requirements:
// // Take birth year input from user.
// // Use Date() to get current year.
// // Calculate the age.
let birthYear = prompt("Enter your birth year:");
let currentYear = new Date().getFullYear();
let age = currentYear - birthYear;
console.log("Your age is " + age);

// Output
// Enter your birth year: 2000
// Your age is 24


// // Task 3 – Website Loading Simulation
// // Simulate a website loading message.
// // Requirements:
// // Immediately print "Website Loading...".
// // After 3 seconds, print "Website Loaded Successfully" using 
// // setTimeout().
console.log("Website Loading...");
setTimeout(() => {
    console.log("Website Loaded Successfully");
}, (3000));

// // output
// // Website Loading...
// // // After 3 seconds
// // Website Loaded Successfully

// // Task 4 – Automatic Notification System
// // Create a program that sends a reminder every 5 seconds.
// // Requirements:
// // Print "Take a short break" every 5 seconds.
// // Stop the reminder after 20 seconds.
// // Use:
// // setInterval()
// // clearInterval()
let reminder = setInterval(() => {
    console.log("Take a short break");
}, 5000);
setTimeout(() => {
    clearInterval(reminder);
    console.log("Reminder stopped");
}, 20000);

// // Output
// // Take a short break
// // // After 5 seconds
// // Take a short break
// // // After 10 seconds
// // Take a short break
// // // After 15 seconds
// // Take a short break
// // // After 20 seconds
// // Reminder stopped


// // Task 5 – Online Order Status System
// // Simulate a food order process.
// // Steps:
// // Print "Order Placed".
// // After 2 seconds → "Order Preparing".
// // After 5 seconds → "Out for Delivery".
// // After 8 seconds → "Order Delivered".
// // Use setTimeout().
console.log("Order Placed");
setTimeout(() => {
    console.log("Order Preparing");
}
, 2000);
setTimeout(() => {
    console.log("Out for Delivery");
}, 5000);
setTimeout(() => {
    console.log("Order Delivered");
}, 8000);

// Output
// Order Placed
// // After 2 seconds
// Order Preparing
// // After 5 seconds
// Out for Delivery
// // After 8 seconds
// Order Delivered

// Task 6 – API Data Viewer
// Use this API:
// https://jsonplaceholder.typicode.com/todos/
// Requirements:
// Fetch the API.
// Convert response to JSON.
// Print all todo titles in console.
fetch("https://jsonplaceholder.typicode.com/todos/")
    .then(response => response.json())
    .then(data => {
        data.forEach(todo => {
            console.log(todo.title);
        });
    });


// Task 7 – Completed Task Filter
// From the same API:
// Requirements:
// Print only tasks where:
// completed = true
fetch("https://jsonplaceholder.typicode.com/todos/")
    .then(response => response.json())
    .then(data => {
        data.forEach(todo => {
            if (todo.completed) {
                console.log(todo.title);
            }
        });
    });

// Task 8 – API Error Handling
// Create a program that:
// Fetch API data.
// If success → print "Data received".
// If error → print "Server Error".
// Always print "Process Completed" using .finally().
fetch("https://jsonplaceholder.typicode.com/todos/")
    .then(response => {
        if (response.ok) {
            return response.json();
        } else {
            throw new Error("Server Error");
        }
    })
    .then(data => {
        console.log("Data received");
    })
    .catch(error => {
        console.log(error.message);
    })
    .finally(() => {
        console.log("Process Completed");
    });

// Task 9 – Meeting Countdown Timer
// Create a countdown timer.
// Requirements:
// Start from 10 seconds.
// Decrease every second.
// When it reaches 0, print "Meeting Started".
let countdown = 10;
let timer = setInterval(() => {
    console.log(countdown);
    countdown--;
    if (countdown < 0) {
        clearInterval(timer);
        console.log("Meeting Started");
    }
}, 1000);


// Task 10 – Login Session Timeout
// Simulate user session expiration.
// Requirements:
// Print "User Logged In".
// // After 10 seconds, print "Session Expired. Please Login Again".
console.log("User Logged In");
setTimeout(() => {
    console.log("Session Expired. Please Login Again");
}
, 10000);

