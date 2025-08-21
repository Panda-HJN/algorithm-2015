/**
 * Commit test cases for Two Sum problem
 * 
 * This file contains comprehensive test cases for final validation and scoring.
 * These cases cover various scenarios including edge cases and complex situations.
 */

const { getSolution } = require('./test-helper');

const commitTestCases = [
    // Basic cases
    {
        input: {
            nums: [2, 7, 11, 15],
            target: 9
        },
        expected: [0, 1],
        description: "Basic case: two numbers at the beginning"
    },
    {
        input: {
            nums: [3, 2, 4],
            target: 6
        },
        expected: [1, 2],
        description: "Middle numbers: non-consecutive indices"
    },
    {
        input: {
            nums: [3, 3],
            target: 6
        },
        expected: [0, 1],
        description: "Duplicate numbers: same values at different indices"
    },
    
    // Edge cases
    {
        input: {
            nums: [0, 1, 2, 3],
            target: 3
        },
        expected: [1, 2],
        description: "Zero included: zero in the array"
    },
    {
        input: {
            nums: [1000000, 2000000, 3000000],
            target: 5000000
        },
        expected: [0, 2],
        description: "Large numbers: large integer values"
    },
    {
        input: {
            nums: [-1, -2, -3, -4],
            target: -5
        },
        expected: [0, 3],
        description: "Negative target: negative sum required"
    },
    {
        input: {
            nums: [-1, 2, 3, -4],
            target: 1
        },
        expected: [0, 1],
        description: "Mixed signs: both positive and negative numbers"
    },
    
    // Edge cases with constraints
    {
        input: {
            nums: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
            target: 11
        },
        expected: [0, 9],
        description: "Maximum length: edge elements add up"
    },
    {
        input: {
            nums: [1, 3, 5, 7, 9, 11, 13, 15],
            target: 16
        },
        expected: [1, 6],
        description: "Odd numbers: only odd numbers in array"
    },
    {
        input: {
            nums: [2, 4, 6, 8, 10, 12],
            target: 14
        },
        expected: [2, 4],
        description: "Even numbers: only even numbers in array"
    },
    
    // Complex cases
    {
        input: {
            nums: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15],
            target: 16
        },
        expected: [0, 14],
        description: "Complex array: large array with multiple solutions"
    },
    {
        input: {
            nums: [3, 3, 3, 3, 3],
            target: 6
        },
        expected: [0, 1],
        description: "All duplicates: all elements are the same"
    },
    {
        input: {
            nums: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
            target: 19
        },
        expected: [8, 9],
        description: "Consecutive last: last two elements add up"
    },
    
    // Performance test cases
    {
        input: {
            nums: Array.from({length: 10000}, (_, i) => i),
            target: 19999
        },
        expected: [9999, 10000],
        description: "Large array: performance test with large input"
    },
    
    // Stress test cases
    {
        input: {
            nums: Array.from({length: 100}, (_, i) => i * 2),
            target: 198
        },
        expected: [49, 50],
        description: "Stress test: medium sized array"
    }
];

/**
 * Run commit test cases for final validation
 */
async function runCommitTests() {
    console.log('🔍 Running Two Sum Commit Test Cases...\n');
    
    try {
        const twoSum = await getSolution();
        const failedTests = [];
        
        for (let i = 0; i < commitTestCases.length; i++) {
            const testCase = commitTestCases[i];
            
            try {
                const result = twoSum(testCase.input.nums, testCase.input.target);
            const sortedResult = result.sort((a, b) => a - b);
            const sortedExpected = testCase.expected.sort((a, b) => a - b);
            
            if (JSON.stringify(sortedResult) === JSON.stringify(sortedExpected)) {
                console.log(`✅ Test ${i + 1}: ${testCase.description}`);
                console.log(`   Input: nums = [${testCase.input.nums.join(', ')}], target = ${testCase.input.target}`);
                console.log(`   Output: [${result}]\n`);
            } else {
                console.log(`❌ Test ${i + 1}: ${testCase.description}`);
                console.log(`   Input: nums = [${testCase.input.nums.join(', ')}], target = ${testCase.input.target}`);
                console.log(`   Expected: [${testCase.expected}], Got: [${result}]\n`);
                failedTests.push(testCase);
            }
        } catch (error) {
            console.log(`❌ Test ${i + 1}: ${testCase.description}`);
            console.log(`   Input: nums = [${testCase.input.nums.join(', ')}], target = ${testCase.input.target}`);
            console.log(`   Error: ${error.message}\n`);
            failedTests.push(testCase);
        }
    }
    
    console.log(`\n📊 Final Results:`);
    console.log(`Total Tests: ${commitTestCases.length}`);
    console.log(`Passed: ${commitTestCases.length - failedTests.length}`);
    console.log(`Failed: ${failedTests.length}`);
    
    if (failedTests.length === 0) {
        console.log('🎉 All commit tests passed! Solution is ready for submission.');
        return true;
    } else {
        console.log('\n🚨 Failed Test Cases Summary:');
        failedTests.forEach((test, index) => {
            console.log(`${index + 1}. ${test.description}`);
            console.log(`   Input: nums = [${test.input.nums.join(', ')}], target = ${test.input.target}`);
            console.log(`   Expected: [${test.expected}]\n`);
        });
        console.log('⚠️  Some tests failed. Please review and fix your solution.');
        return false;
    }
    } catch (error) {
        console.error('❌ Error loading solution:', error.message);
        return false;
    }
}

// Run tests if this file is executed directly
if (require.main === module) {
    runCommitTests().catch(console.error);
}

module.exports = { commitTestCases, runCommitTests };