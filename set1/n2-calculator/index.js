// Armel Meinard Y. Cruz
// IV-BSIT-B
// Activity N2 - Calculator
// 11/29/2026

// Create a project folder named n2-calculator with a calculator split across separate modules. 
// 1. Create at least two custom modules: operations.js (add, subtract, multiply, divide, average) 
// and formatter.js (a function that formats a result for display, such as 12 + 8 = 20). 
// 2. Export the functions using module.exports and import them into index.js using require(). 
// 3. index.js reads the operation and the numbers from the command line, for example node 
// index.js add 12 8. Use process.argv to read them. 
// 4. Division by zero and unknown operations must show a clear error message instead of a wrong 
// answer. 
// 5. Use at least one built-in module (for example os or path) somewhere in the program. 

const operations = require('./operation');
const formatter = require('./formatter');
const path = require('path');

const filename = path.basename(__filename);

console.log(`Running ${filename}...`);


const num1 = parseFloat(process.argv[2]); 
const operator = process.argv[3];
const num2 = parseFloat(process.argv[4]);

if (isNaN(num1) || isNaN(num2)) {
    console.error('Error: Both arguments must be valid numbers.');
    process.exit(1);
};

if (!operator || process.argv.length < 5 || !Number.isFinite(num1) || !Number.isFinite(num2)) {
    console.error('Error: Invalid arguments.');
    process.exit(1);
} else {
    try{
        let result;
        let operatorName;
        switch (operator) {
            case '+':
                result = operations.addition(num1, num2);
                operatorName = 'addition';
                break;
            case '-':
                result = operations.subtraction(num1, num2);
                operatorName = 'subtraction';
                break;
            case '*':
                result = operations.multiplication(num1, num2);
                operatorName = 'multiplication';
                break;
            case '/':
                result = operations.division(num1, num2);
                operatorName = 'division';
                break;
            case '%':
                result = operations.modulus(num1, num2);
                operatorName = 'modulus';
                break;
            default:
                console.error('Error: Invalid operator. Please use +, -, *, /, or %.');
                process.exit(1);
        }
        console.log(formatter.formatResult(result, operatorName, num1, num2));
    } catch (error) {
        console.error('Error:', error.message);
        process.exit(1);
    }
}