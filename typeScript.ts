// Create an object literal named testExecutionSummary
const testExecutionSummary = {
    suiteName: "Login Test Suite",
    totalTests: 100,
    passedTests: 95,
    failedTests: 5,
    executionTime: "2 minutes 30 seconds"
};

// Print all property values
console.log("Suite Name:", testExecutionSummary.suiteName);
console.log("Total Tests:", testExecutionSummary.totalTests);
console.log("Passed Tests:", testExecutionSummary.passedTests);
console.log("Failed Tests:", testExecutionSummary.failedTests);
console.log("Execution Time:", testExecutionSummary.executionTime);

// Calculate and print pass percentage
const passPercentage =
    (testExecutionSummary.passedTests / testExecutionSummary.totalTests) * 100;

console.log("Pass Percentage:", passPercentage.toFixed(2) + "%");

// Print execution status
console.log("Execution Status:");

// Check failedTests count using conditional statement
if (testExecutionSummary.failedTests === 0) {
    console.log("Execution Successful");
} else {
    console.log("Execution Completed with Failures");
}