/**
 * Valid Sudoku Test Helper
 * 
 * This file provides helper functions for testing the validSudoku solution.
 */

/**
 * Get the solution function to test
 * @returns {function} The solution function
 */
function getSolution() {
    try {
        // Try to import from solution.js first
        const solutionModule = require('./solution.js');
        return solutionModule.default || solutionModule.validSudoku;
    } catch (error) {
        console.error('Could not load solution:', error.message);
        return null;
    }
}

/**
 * Test cases for validSudoku
 * @returns {Array} Array of test cases
 */
function getTestCases() {
    return [
        {
            name: "Example 1 - Valid Sudoku board",
            input: [
                ["5","3",".",".","7",".",".",".","."],
                ["6",".",".","1","9","5",".",".","."],
                [".","9","8",".",".",".",".","6","."],
                ["8",".",".",".","6",".",".",".","3"],
                ["4",".",".","8",".","3",".",".","1"],
                ["7",".",".",".","2",".",".",".","6"],
                [".","6",".",".",".",".","2","8","."],
                [".",".",".","4","1","9",".",".","5"],
                [".",".",".",".","8",".",".","7","9"]
            ],
            expected: true
        },
        {
            name: "Example 2 - Invalid Sudoku board (duplicate in row)",
            input: [
                ["5","3",".",".","7",".",".",".","."],
                ["6",".",".","1","9","5",".",".","."],
                [".","9","8",".",".",".",".","6","."],
                ["8",".",".",".","6",".",".",".","3"],
                ["4",".",".","8",".","3",".",".","1"],
                ["7",".",".",".","2",".",".",".","6"],
                [".","6",".",".",".",".","2","8","."],
                [".",".",".","4","1","9",".",".","5"],
                [".",".",".",".","8",".",".","7","5"] // Duplicate 5 in last row
            ],
            expected: false
        },
        {
            name: "Example 3 - Invalid Sudoku board (duplicate in column)",
            input: [
                ["5","3",".",".","7",".",".",".","."],
                ["6",".",".","1","9","5",".",".","."],
                [".","9","8",".",".",".",".","6","."],
                ["8",".",".",".","6",".",".",".","3"],
                ["4",".",".","8",".","3",".",".","1"],
                ["7",".",".",".","2",".",".",".","6"],
                [".","6",".",".",".",".","2","8","."],
                ["5",".",".","4","1","9",".",".","5"], // Duplicate 5 in first column
                [".",".",".",".","8",".",".","7","9"]
            ],
            expected: false
        },
        {
            name: "Example 4 - Invalid Sudoku board (duplicate in 3x3 box)",
            input: [
                ["5","3",".",".","7",".",".",".","."],
                ["6",".",".","1","9","5",".",".","."],
                [".","9","8",".",".",".",".","6","."],
                ["8",".",".",".","6",".",".",".","3"],
                ["4",".",".","8",".","3",".",".","1"],
                ["7",".",".",".","2",".",".",".","6"],
                [".","6",".",".",".",".","2","8","."],
                [".",".",".","4","1","9",".",".","5"],
                ["5",".",".",".","8",".",".","7","9"] // Duplicate 5 in bottom-left box
            ],
            expected: false
        },
        {
            name: "Example 5 - Empty board",
            input: [
                [".",".",".",".",".",".",".",".","."],
                [".",".",".",".",".",".",".",".","."],
                [".",".",".",".",".",".",".",".","."],
                [".",".",".",".",".",".",".",".","."],
                [".",".",".",".",".",".",".",".","."],
                [".",".",".",".",".",".",".",".","."],
                [".",".",".",".",".",".",".",".","."],
                [".",".",".",".",".",".",".",".","."],
                [".",".",".",".",".",".",".",".","."]
            ],
            expected: true
        },
        {
            name: "Example 6 - Full valid board",
            input: [
                ["5","3","4","6","7","8","9","1","2"],
                ["6","7","2","1","9","5","3","4","8"],
                ["1","9","8","3","4","2","5","6","7"],
                ["8","5","9","7","6","1","4","2","3"],
                ["4","2","6","8","5","3","7","9","1"],
                ["7","1","3","9","2","4","8","5","6"],
                ["9","6","1","5","3","7","2","8","4"],
                ["2","8","7","4","1","9","6","3","5"],
                ["3","4","5","2","8","6","1","7","9"]
            ],
            expected: true
        },
        {
            name: "Example 7 - Board with single duplicate",
            input: [
                ["5","3",".",".","7",".",".",".","."],
                ["6",".",".","1","9","5",".",".","."],
                [".","9","8",".",".",".",".","6","."],
                ["8",".",".",".","6",".",".",".","3"],
                ["4",".",".","8",".","3",".",".","1"],
                ["7",".",".",".","2",".",".",".","6"],
                [".","6",".",".",".",".","2","8","."],
                [".",".",".","4","1","9",".",".","5"],
                ["5",".",".",".","8",".",".","7","9"] // Duplicate 5 in first column
            ],
            expected: false
        },
        {
            name: "Example 8 - Board with numbers beyond 1-9",
            input: [
                ["5","3",".",".","7",".",".",".","."],
                ["6",".",".","1","9","5",".",".","."],
                [".","9","8",".",".",".",".","6","."],
                ["8",".",".",".","6",".",".",".","3"],
                ["4",".",".","8",".","3",".",".","1"],
                ["7",".",".",".","2",".",".",".","6"],
                [".","6",".",".",".",".","2","8","."],
                [".",".",".","4","1","9",".",".","0"], // Invalid number 0
                [".",".",".",".","8",".",".","7","9"]
            ],
            expected: false
        },
        {
            name: "Example 9 - Edge case with minimal valid board",
            input: [
                [".",".",".",".",".",".",".",".","."],
                [".",".",".",".",".",".",".",".","."],
                [".",".",".",".",".",".",".",".","."],
                [".",".",".",".",".",".",".",".","."],
                [".",".",".",".",".",".",".",".","."],
                [".",".",".",".",".",".",".",".","."],
                [".",".",".",".",".",".",".",".","."],
                [".",".",".",".",".",".",".",".","."],
                [".",".",".",".",".",".",".",".","."]
            ],
            expected: true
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

    console.log('Running Valid Sudoku Tests...\n');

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