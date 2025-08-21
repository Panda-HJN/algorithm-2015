/**
 * Commit test cases for Contains Duplicate problem
 * 
 * This file contains comprehensive test cases for final validation and scoring.
 * These cases cover various scenarios including edge cases and complex situations.
 */

const { getSolution } = require('./test-helper');

const commitTestCases = [
    // Basic cases
    {
        input: {
            nums: [1, 2, 3, 1]
        },
        expected: true,
        description: "Basic case: duplicate at the end"
    },
    {
        input: {
            nums: [1, 2, 3, 4]
        },
        expected: false,
        description: "No duplicates: all unique numbers"
    },
    {
        input: {
            nums: [1, 1, 1, 1]
        },
        expected: true,
        description: "All duplicates: all elements are the same"
    },
    
    // Edge cases
    {
        input: {
            nums: []
        },
        expected: false,
        description: "Empty array: no elements"
    },
    {
        input: {
            nums: [1]
        },
        expected: false,
        description: "Single element: only one number"
    },
    {
        input: {
            nums: [1, 2, 3, 4, 5]
        },
        expected: false,
        description: "Small array: all unique"
    },
    {
        input: {
            nums: [1, 1, 2, 2, 3, 3]
        },
        expected: true,
        description: "Multiple duplicates: several pairs"
    },
    
    // Large arrays
    {
        input: {
            nums: Array.from({length: 100}, (_, i) => i)
        },
        expected: false,
        description: "Large array: all unique numbers"
    },
    {
        input: {
            nums: Array.from({length: 100}, (_, i) => i % 50)
        },
        expected: true,
        description: "Large array with duplicates: many duplicates"
    },
    
    // Edge cases with constraints
    {
        input: {
            nums: [0, 0]
        },
        expected: true,
        description: "Zero duplicates: zero values"
    },
    {
        input: {
            nums: [-1, -2, -3, -1]
        },
        expected: true,
        description: "Negative numbers: negative duplicates"
    },
    {
        input: {
            nums: [1, 2, 3, 1, 2, 3, 4]
        },
        expected: true,
        description: "Multiple duplicates: several duplicate pairs"
    },
    
    // Performance test cases
    {
        input: {
            nums: Array.from({length: 10000}, (_, i) => i)
        },
        expected: false,
        description: "Very large array: performance test with all unique"
    },
    {
        input: {
            nums: Array.from({length: 10000}, (_, i) => i % 5000)
        },
        expected: true,
        description: "Very large array: performance test with duplicates"
    }
];

/**
 * Run commit test cases for final validation
 */
async function runCommitTests() {
    console.log('🔍 Running Contains Duplicate Commit Test Cases...\n');
    
    try {
        const containsDuplicate = await getSolution();
        const failedTests = [];
        
        for (let i = 0; i < commitTestCases.length; i++) {
            const testCase = commitTestCases[i];
            
            try {
                const result = containsDuplicate(testCase.input.nums);
                
                if (result === testCase.expected) {
                    console.log(`✅ Test ${i + 1}: ${testCase.description}`);
                    console.log(`   Input: nums = [${testCase.input.nums.slice(0, 10).join(', ')}${testCase.input.nums.length > 10 ? '...' : ''}]`);
                    console.log(`   Output: ${result}\n`);
                } else {
                    console.log(`❌ Test ${i + 1}: ${testCase.description}`);
                    console.log(`   Input: nums = [${testCase.input.nums.slice(0, 10).join(', ')}${testCase.input.nums.length > 10 ? '...' : ''}]`);
                    console.log(`   Expected: ${testCase.expected}, Got: ${result}\n`);
                    failedTests.push(testCase);
                }
            } catch (error) {
                console.log(`❌ Test ${i + 1}: ${testCase.description}`);
                console.log(`   Input: nums = [${testCase.input.nums.slice(0, 10).join(', ')}${testCase.input.nums.length > 10 ? '...' : ''}]`);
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
                console.log(`   Input: nums = [${test.input.nums.slice(0, 10).join(', ')}${test.input.nums.length > 10 ? '...' : ''}]`);
                console.log(`   Expected: ${test.expected}\n`);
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