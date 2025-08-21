/**
 * Valid Anagram Test Helper
 * 
 * This file provides helper functions for testing the validAnagram solution.
 */

/**
 * Get the solution function to test
 * @returns {function} The solution function
 */
function getSolution() {
    try {
        // Try to import from solution.js first
        const solutionModule = require('./solution.js');
        return solutionModule.default || solutionModule.validAnagram;
    } catch (error) {
        console.error('Could not load solution:', error.message);
        return null;
    }
}

/**
 * Test cases for validAnagram
 * @returns {Array} Array of test cases
 */
function getTestCases() {
    return [
        {
            name: "Example 1 - Valid anagram",
            input: {
                s: "anagram",
                t: "nagaram"
            },
            expected: true
        },
        {
            name: "Example 2 - Invalid anagram",
            input: {
                s: "rat",
                t: "car"
            },
            expected: false
        },
        {
            name: "Example 3 - Same strings",
            input: {
                s: "hello",
                t: "hello"
            },
            expected: true
        },
        {
            name: "Example 4 - Different lengths",
            input: {
                s: "abc",
                t: "abcd"
            },
            expected: false
        },
        {
            name: "Example 5 - Empty strings",
            input: {
                s: "",
                t: ""
            },
            expected: true
        },
        {
            name: "Example 6 - Single character",
            input: {
                s: "a",
                t: "a"
            },
            expected: true
        },
        {
            name: "Example 7 - Different single characters",
            input: {
                s: "a",
                t: "b"
            },
            expected: false
        },
        {
            name: "Example 8 - Case sensitivity",
            input: {
                s: "Hello",
                t: "hello"
            },
            expected: false
        },
        {
            name: "Example 9 - All same characters",
            input: {
                s: "aaaa",
                t: "aaaa"
            },
            expected: true
        },
        {
            name: "Example 10 - Permutation with different order",
            input: {
                s: "listen",
                t: "silent"
            },
            expected: true
        },
        {
            name: "Example 11 - Different characters",
            input: {
                s: "abcd",
                t: "abce"
            },
            expected: false
        },
        {
            name: "Example 12 - Large strings",
            input: {
                s: "a".repeat(1000) + "b".repeat(1000),
                t: "b".repeat(1000) + "a".repeat(1000)
            },
            expected: true
        },
        {
            name: "Example 13 - Almost anagram (one character different)",
            input: {
                s: "anagram",
                t: "anagrm"
            },
            expected: false
        },
        {
            name: "Example 14 - Mixed letters",
            input: {
                s: "javascript",
                t: "scriptjava"
            },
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

    console.log('Running Valid Anagram Tests...\n');

    for (const testCase of testCases) {
        try {
            const result = solution(testCase.input.s, testCase.input.t);
            
            if (result === testCase.expected) {
                console.log(`✅ ${testCase.name}`);
                passed++;
            } else {
                console.log(`❌ ${testCase.name}`);
                console.log(`   Input: s="${testCase.input.s}", t="${testCase.input.t}"`);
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