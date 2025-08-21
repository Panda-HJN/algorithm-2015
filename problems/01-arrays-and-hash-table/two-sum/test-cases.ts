/**
 * Test cases for Two Sum problem
 * 
 * You can modify these test cases to test your solution locally before running the full test suite.
 * These are basic test cases for debugging and validation.
 */

import twoSum from './solution';

interface TestCase {
    input: {
        nums: number[];
        target: number;
    };
    expected: number[];
    description: string;
}

const testCases: TestCase[] = [
    {
        input: {
            nums: [2, 7, 11, 15],
            target: 9
        },
        expected: [0, 1],
        description: "Basic case: two numbers at the beginning add up to target"
    },
    {
        input: {
            nums: [3, 2, 4],
            target: 6
        },
        expected: [1, 2],
        description: "Middle numbers: numbers in the middle add up to target"
    },
    {
        input: {
            nums: [3, 3],
            target: 6
        },
        expected: [0, 1],
        description: "Same numbers: duplicate values add up to target"
    },
    {
        input: {
            nums: [-1, -2, -3, -4, -5],
            target: -8
        },
        expected: [2, 4],
        description: "Negative numbers: negative numbers add up to target"
    },
    {
        input: {
            nums: [1, 2, 3, 4, 5],
            target: 9
        },
        expected: [3, 4],
        description: "Larger numbers: larger numbers add up to target"
    }
];

/**
 * Run test cases locally
 */
function runTestCases() {
    console.log('Running Two Sum Test Cases...\n');
    
    let passed = 0;
    let failed = 0;
    
    for (let i = 0; i < testCases.length; i++) {
        const testCase = testCases[i];
        
        try {
            const result = twoSum(testCase.input.nums, testCase.input.target);
            const sortedResult = result.sort((a, b) => a - b);
            const sortedExpected = testCase.expected.sort((a, b) => a - b);
            
            if (JSON.stringify(sortedResult) === JSON.stringify(sortedExpected)) {
                console.log(`✅ Test ${i + 1}: ${testCase.description}`);
                console.log(`   Input: nums = [${testCase.input.nums}], target = ${testCase.input.target}`);
                console.log(`   Output: [${result}]\n`);
                passed++;
            } else {
                console.log(`❌ Test ${i + 1}: ${testCase.description}`);
                console.log(`   Input: nums = [${testCase.input.nums}], target = ${testCase.input.target}`);
                console.log(`   Expected: [${testCase.expected}], Got: [${result}]\n`);
                failed++;
            }
        } catch (error) {
            console.log(`❌ Test ${i + 1}: ${testCase.description}`);
            console.log(`   Input: nums = [${testCase.input.nums}], target = ${testCase.input.target}`);
            console.log(`   Error: ${(error as Error).message}\n`);
            failed++;
        }
    }
    
    console.log(`Test Results: ${passed} passed, ${failed} failed`);
    console.log(`Total Tests: ${testCases.length}`);
    
    if (failed === 0) {
        console.log('🎉 All tests passed!');
    } else {
        console.log('⚠️  Some tests failed. Keep working!');
    }
}

// Run tests if this file is executed directly
if (require.main === module) {
    runTestCases();
}

export { testCases, runTestCases };