// Kindly do not modify the prewritten code.
// Your task is to implement the functions below to make the calculator work.

let display = document.getElementById('display');
let currentInput = '';

function updateDisplay() {
    display.innerText = currentInput || '0';
}

function clearDisplay() {
    // TODO: Implement the clearDisplay function
    // This function should reset the currentInput and update the display
    currentInput = '';
    updateDisplay();
}

function deleteLast() {
    // TODO: Implement the deleteLast function
    // This function should remove the last character from currentInput and update the display
    currentInput = currentInput.slice(0, -1);
    updateDisplay();
}

function appendNumber(number) {
    // TODO: Implement the appendNumber function
    // This function should add the given number to currentInput and update the display
    currentInput += number;
    updateDisplay();
}

function appendOperator(operator) {
    // TODO: Implement the appendOperator function
    // This function should add the given operator to currentInput and update the display
    currentInput += operator;
    updateDisplay();
}

function calculateResult() {
    // TODO: Implement the calculateResult function
    // This function should evaluate the currentInput, display the result, and handle errors
    try {
        let expression = currentInput.replace(/%/g, '/100');
        let result = eval(expression);

        if (result === undefined || isNaN(result)) {
            display.innerText = 'Error';
            currentInput = '';
        } else {
            currentInput = result.toString();
            display.innerText = currentInput;
        }
    } catch (error) {
        display.innerText = 'Error';
        currentInput = '';
    }
}
