/**
 * Longest Consecutive Sequence Test Helper
 * 
 * This file provides helper functions for testing the longestConsecutive solution.
 */

/**
 * Get the solution function to test
 * @returns {function} The solution function
 */
function getSolution() {
    try {
        // Try to import from solution.js first
        const solutionModule = require('./solution.js');
        return solutionModule.default || solutionModule.longestConsecutive;
    } catch (error) {
        console.error('Could not load solution:', error.message);
        return null;
    }
}

/**
 * Test cases for longestConsecutive
 * @returns {Array} Array of test cases
 */
function getTestCases() {
    return [
        {
            name: "Example 1 - Basic consecutive sequence",
            input: [100, 4, 200, 1, 3, 2],
            expected: 4
        },
        {
            name: "Example 2 - Full consecutive range",
            input: [0, 3, 7, 2, 5, 8, 4, 6, 0, 1],
            expected: 9
        },
        {
            name: "Example 3 - Single element",
            input: [1],
            expected: 1
        },
        {
            name: "Example 4 - Empty array",
            input: [],
            expected: 0
        },
        {
            name: "Example 5 - Descending consecutive sequence",
            input: [9, 8, 7, 6, 5],
            expected: 5
        },
        {
            name: "Example 6 - Duplicate numbers",
            input: [1, 2, 2, 3, 4, 4],
            expected: 4
        },
        {
            name: "Example 7 - Negative numbers",
            input: [-1, 0, 1, -2, -3],
            expected: 5
        },
        {
            name: "Example 8 - Large range",
            input: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
            expected: 10
        },
        {
            name: "Example 9 - Scattered numbers",
            input: [100, 101, 102, 1, 2, 3, 10, 11, 12],
            expected: 3
        },
        {
            name: "Example 10 - Very large numbers",
            input: [1000000000, 1000000001, 1000000002],
            expected: 3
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

    console.log('Running Longest Consecutive Sequence Tests...\n');

    for (const testCase of testCases) {
        try {
            const result = solution(testCase.input);
            
            if (result === testCase.expected) {
                console.log(`✅ ${testCase.name}`);
                passed++;
            } else {
                console.log(`❌ ${testCase.name}`);
                console.log(`   Input: ${JSON.stringify(testCase.input)}`);
                console.log(`   Expected: ${testCase.expected}`);
                console.log(`   Received: ${result}`);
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

// Export functions for use in other test files
module.exports = {
    getSolution,
    getTestCases,
    runTests
};

// Run tests if this file is executed directly
if (require.main === module) {
    runTests();
}