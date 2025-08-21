/**
 * Top K Frequent Elements Test Helper
 * 
 * This file provides helper functions for testing the topKFrequentElements solution.
 */

/**
 * Get the solution function to test
 * @returns {function} The solution function
 */
function getSolution() {
    try {
        // Try to import from solution.js first
        const solutionModule = require('./solution.js');
        return solutionModule.default || solutionModule.topKFrequentElements;
    } catch (error) {
        console.error('Could not load solution:', error.message);
        return null;
    }
}

/**
 * Test cases for topKFrequentElements
 * @returns {Array} Array of test cases
 */
function getTestCases() {
    return [
        {
            name: "Example 1 - Basic case",
            input: {
                nums: [1, 1, 1, 2, 2, 3],
                k: 2
            },
            expected: [1, 2]
        },
        {
            name: "Example 2 - Single element",
            input: {
                nums: [1],
                k: 1
            },
            expected: [1]
        },
        {
            name: "Example 3 - All same frequency",
            input: {
                nums: [1, 2, 3, 4],
                k: 2
            },
            expected: [1, 2] // Any order is acceptable
        },
        {
            name: "Example 4 - Large array",
            input: {
                nums: [1, 1, 1, 2, 2, 2, 3, 3, 4],
                k: 2
            },
            expected: [1, 2]
        },
        {
            name: "Example 5 - Negative numbers",
            input: {
                nums: [-1, -1, -2, -2, -3, -3, -3],
                k: 2
            },
            expected: [-3, -1] // -3 appears 3 times, -1 and -2 appear 2 times each
        },
        {
            name: "Example 6 - Mixed frequencies",
            input: {
                nums: [4, 4, 4, 4, 1, 1, 2, 2, 3, 3, 3],
                k: 3
            },
            expected: [4, 3, 2] // 4 appears 4 times, 3 appears 3 times, 2 appears 2 times
        },
        {
            name: "Example 7 - Zero included",
            input: {
                nums: [0, 0, 0, 1, 1, 2],
                k: 2
            },
            expected: [0, 1]
        },
        {
            name: "Example 8 - Edge case with k=1",
            input: {
                nums: [5, 5, 5, 2, 2, 2, 1],
                k: 1
            },
            expected: [5]
        },
        {
            name: "Example 9 - Many duplicates",
            input: {
                nums: [1, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 4, 4, 5],
                k: 3
            },
            expected: [1, 2, 3]
        },
        {
            name: "Example 10 - Random frequencies",
            input: {
                nums: [3, 1, 4, 1, 5, 9, 2, 6, 5, 3, 5, 8, 9, 7, 9, 3, 2, 3, 8],
                k: 4
            },
            expected: [3, 5, 9, 1] // 3 appears 4 times, 5 appears 3 times, 9 appears 3 times, 1 appears 2 times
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

    console.log('Running Top K Frequent Elements Tests...\n');

    for (const testCase of testCases) {
        try {
            const result = solution(testCase.input.nums, testCase.input.k);
            
            if (arraysContainSameElements(result, testCase.expected)) {
                console.log(`✅ ${testCase.name}`);
                passed++;
            } else {
                console.log(`❌ ${testCase.name}`);
                console.log(`   Input: nums=${JSON.stringify(testCase.input.nums)}, k=${testCase.input.k}`);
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
 * Check if two arrays contain the same elements (order doesn't matter)
 */
function arraysContainSameElements(arr1, arr2) {
    if (!Array.isArray(arr1) || !Array.isArray(arr2)) {
        return false;
    }
    
    if (arr1.length !== arr2.length) {
        return false;
    }
    
    // Create frequency maps for both arrays
    const freq1 = {};
    const freq2 = {};
    
    for (const num of arr1) {
        freq1[num] = (freq1[num] || 0) + 1;
    }
    
    for (const num of arr2) {
        freq2[num] = (freq2[num] || 0) + 1;
    }
    
    // Compare frequency maps
    const keys1 = Object.keys(freq1);
    const keys2 = Object.keys(freq2);
    
    if (keys1.length !== keys2.length) {
        return false;
    }
    
    for (const key of keys1) {
        if (freq1[key] !== freq2[key]) {
            return false;
        }
    }
    
    return true;
}

/**
 * Helper function to count frequencies in an array
 */
function countFrequencies(nums) {
    const frequency = {};
    for (const num of nums) {
        frequency[num] = (frequency[num] || 0) + 1;
    }
    return frequency;
}

// Export functions for use in other test files
module.exports = {
    getSolution,
    getTestCases,
    runTests,
    arraysContainSameElements,
    countFrequencies
};

// Run tests if this file is executed directly
if (require.main === module) {
    runTests();
}