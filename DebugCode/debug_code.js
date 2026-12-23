function performOperation() {
    // Get user input from input fields
    let num1 = document.getElementById('input1').value;
    let num2 = document.getElementById('input2').value
    // Check if inputs are valid numbers
    if (!isNaN(num1) && !isNaN(num2)) {
        // Perform the operation
        let result = add(num1, num2);

        // Display the result
        displayResult(result);
        // Perform the operation
        result = substract(num1, num2);

        // Display the result
        displayResult(result);
        // Perform the operation
        result = multiply(num1, num2);

        // Display the result
        displayResult(result);
        // Perform the operation
        result = divide(num1, num2);

        // Display the result
        displayResult(result);
    } else {
        disdplayResult("Pleanse enter valid numbers");
    }
}

function add(a, b) {
    // Introduce a debugger statement to pause the execution
    debugger;

    // Add the numbers
    return a + b;
}

function substract(a, b) {
    // Introduce a debugger statement to pause the execution
    debugger;

    // Substract the numbers
    return a * b;
}

function multiply(a, b) {
    // Introduce a debugger statement to pause the execution
    debugger;

    // Multiply the numbers
    return a * b;
}

function divide(a, b) {
    // Introduce a debugger statement to pause the execution
    debugger;

    // Divide the numbers
    return a / b;
}

function displayResult(result) {
    // Display the result in the paragraph element
    const resultElement = document.getElementById('result');
    resultElement.textContent = `The result is ${result}`;
}
