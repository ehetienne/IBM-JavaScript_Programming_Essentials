// Defining variables and if else statement

let userRole = "admin";
let accessLevel;

if (userRole === "admin") {
    accessLevel = "Full access granted";
} else if (userRole === "manager") {
    accessLevel = "Limited access granted";
} else {
    accessLevel = "No access granted";
}

console.log("Access level: ", accessLevel);

// Defining variables and nested if ... else statements

let isLoggedIn = true;
let userMessage;

if (isLoggedIn) {
    if (userRole === "admin") {
        userMessage = "Welcome, Admin!";
    } else {
        userMessage = "Welcome, User!";
    }
} else {
    userMessage = "Please log in to access the system";
}

console.log("User message: ", userMessage);

// Defining variables and switch statement

let userType = "subscriber";
let userCategory;

switch (userType) {
    case "admin":
        userCategory = "Administrator";
        break;
    case "manager":
        userCategory = "Manager";
        break;
    case "subscriber":
        userCategory = "Subscriber";
        break;
    default:
        userCategory = "Unknown";
}

console.log("User category:", userCategory);

// Use ternary operator

let isAuthenticated = true;
let authenticationStatus = isAuthenticated ? "Authenticated" : "Not Authenticated";

console.log("Authentication status: ", authenticationStatus);

console.log("++++++++++++++++++++");

// Final practice

let isEmployee = false;
let isEnrolled = true;
let isSubscriber = false;

if (isEmployee) {
    console.log("Has access to Dietary Services");
    if (isEnrolled) {
        console.log("1 on 1 interactions");
    } else {
        console.log("no interaction");
    }
} else if (isSubscriber) {
    console.log("Has partial access to Dietary Services");
} else {
    console.log("Has NOT access to Dietary Services");
}

