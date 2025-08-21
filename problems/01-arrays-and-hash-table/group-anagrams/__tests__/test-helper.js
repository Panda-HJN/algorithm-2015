/**
 * Group Anagrams Test Helper
 * 
 * This file provides helper functions for testing the groupAnagrams solution.
 */

/**
 * Get the solution function to test
 * @returns {function} The solution function
 */
function getSolution() {
    try {
        // Try to import from solution.js first
        const solutionModule = require('./solution.js');
        return solutionModule.default || solutionModule.groupAnagrams;
    } catch (error) {
        console.error('Could not load solution:', error.message);
        return null;
    }
}

/**
 * Test cases for groupAnagrams
 * @returns {Array} Array of test cases
 */
function getTestCases() {
    return [
        {
            name: "Example 1 - Basic anagram groups",
            input: ["eat", "tea", "tan", "ate", "nat", "bat"],
            expected: [["bat"], ["nat", "tan"], ["ate", "eat", "tea"]]
        },
        {
            name: "Example 2 - Single character strings",
            input: ["a", "b", "c", "a"],
            expected: [["a", "a"], ["b"], ["c"]]
        },
        {
            name: "Example 3 - All same strings",
            input: ["hello", "hello", "hello"],
            expected: [["hello", "hello", "hello"]]
        },
        {
            name: "Example 4 - Empty strings",
            input: ["", "", "a", ""],
            expected: [["", "", ""], ["a"]]
        },
        {
            name: "Example 5 - No anagrams",
            input: ["abc", "def", "ghi"],
            expected: [["abc"], ["def"], ["ghi"]]
        },
        {
            name: "Example 6 - Mixed lengths",
            input: ["a", "ab", "ba", "abc", "cba", "b"],
            expected: [["a"], ["b"], ["ab", "ba"], ["abc", "cba"]]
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

    console.log('Running Group Anagrams Tests...\n');

    for (const testCase of testCases) {
        try {
            const result = solution(testCase.input);
            
            // Normalize the result for comparison (order of groups doesn't matter, order within groups doesn't matter)
            const normalizedResult = normalizeResult(result);
            const normalizedExpected = normalizeResult(testCase.expected);
            
            if (JSON.stringify(normalizedResult) === JSON.stringify(normalizedExpected)) {
                console.log(`✅ ${testCase.name}`);
                passed++;
            } else {
                console.log(`❌ ${testCase.name}`);
                console.log(`   Input: ${JSON.stringify(testCase.input)}`);
                console.log(`   Expected: ${JSON.stringify(normalizedExpected)}`);
                console.log(`   Received: ${JSON.stringify(normalizedResult)}`);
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
 * Normalize the result for comparison
 * Sort each group and then sort the array of groups
 */
function normalizeResult(result) {
    if (!Array.isArray(result)) return result;
    
    return result
        .map(group => Array.isArray(group) ? [...group].sort() : group)
        .sort((a, b) => {
            if (Array.isArray(a) && Array.isArray(b)) {
                return a.length - b.length;
            }
            return 0;
        });
}

// Export functions for use in other test files
module.exports = {
    getSolution,
    getTestCases,
    runTests,
    normalizeResult
};

// Run tests if this file is executed directly
if (require.main === module) {
    runTests();
}