/**
 * Product of Array Except Self Test Helper
 * 
 * This file provides helper functions for testing the productOfArrayExceptSelf solution.
 */

/**
 * Get the solution function to test
 * @returns {function} The solution function
 */
function getSolution() {
    try {
        // Try to import from solution.js first
        const solutionModule = require('./solution.js');
        return solutionModule.default || solutionModule.productOfArrayExceptSelf;
    } catch (error) {
        console.error('Could not load solution:', error.message);
        return null;
    }
}

/**
 * Test cases for productOfArrayExceptSelf
 * @returns {Array} Array of test cases
 */
function getTestCases() {
    return [
        {
            name: "Example 1 - Basic product array",
            input: [1, 2, 3, 4],
            expected: [24, 12, 8, 6]
        },
        {
            name: "Example 2 - With negative numbers",
            input: [-1, 2, 3, 4],
            expected: [24, -12, -8, -6]
        },
        {
            name: "Example 3 - With zeros",
            input: [0, 1, 2, 3],
            expected: [6, 0, 0, 0]
        },
        {
            name: "Example 4 - All negative numbers",
            input: [-1, -2, -3, -4],
            expected: [-24, -12, -8, -6]
        },
        {
            name: "Example 5 - Mixed positive and negative",
            input: [2, -3, 4, -5],
            expected: [60, -40, -30, 24]
        },
        {
            name: "Example 6 - Single zero",
            input: [1, 0, 3, 4],
            expected: [0, 12, 0, 0]
        },
        {
            name: "Example 7 - Two zeros",
            input: [0, 0, 1, 2],
            expected: [0, 0, 0, 0]
        },
        {
            name: "Example 8 - Minimum length array",
            input: [1, 2],
            expected: [2, 1]
        },
        {
            name: "Example 9 - Large numbers",
            input: [10, 20, 30],
            expected: [600, 300, 200]
        },
        {
            name: "Example 10 - Edge case with one",
            input: [1, 1, 1, 1],
            expected: [1, 1, 1, 1]
        }
    ];
}

/**
 * Run all tests
 */
function runTests() {
    const solution = getSolution();
    if (!solution) {
        console.error('No solution found. Please implement the solution.');
        return false;
    }

    const testCases = getTestCases();
    let passed = 0;
    let failed = 0;

    console.log('Running Product of Array Except Self Tests...\n');

    for (const testCase of testCases) {
        try {
            const result = solution(testCase.input);
            
            if (arraysEqual(result, testCase.expected)) {
                console.log(`✅ ${testCase.name}`);
                passed++;
            } else {
                console.log(`❌ ${testCase.name}`);
                console.log(`   Input: ${JSON.stringify(testCase.input)}`);
                console.log(`   Expected: ${JSON.stringify(testCase.expected)}`);
                console.log(`   Received: ${JSON.stringify(result)}`);
                failed++;
            }
        } catch (error) {
            console.log(`❌ ${testCase.name} - Error: ${error.message}`);
            failed++;
        }
    }

    console.log(`\nTest Results: ${passed} passed, ${failed} failed`);
    return failed === 0;
}

/**
 * Compare two arrays for equality
 */
function arraysEqual(arr1, arr2) {
    if (!Array.isArray(arr1) || !Array.isArray(arr2)) {
        return false;
    }
    
    if (arr1.length !== arr2.length) {
        return false;
    }
    
    for (let i = 0; i < arr1.length; i++) {
        if (arr1[i] !== arr2[i]) {
            return false;
        }
    }
    
    return true;
}

// Export functions for use in other test files
module.exports = {
    getSolution,
    getTestCases,
    runTests,
    arraysEqual
};

// Run tests if this file is executed directly
if (require.main === module) {
    runTests();
}