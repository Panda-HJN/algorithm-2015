/**
 * Test cases for Two Sum problem
 * 
 * You can modify these test cases to test your solution locally before running the full test suite.
 * These are basic test cases for debugging and validation.
 */

const { getSolution } = require('./test-helper');

const testCases = [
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
            nums: [-1, -2, -3, -4],
            target: -5
        },
        expected: [0, 3],
        description: "Negative target: negative sum required"
    }
];

/**
 * Run test cases for debugging and validation
 */
async function runTests() {
    console.log('🧪 Running Two Sum Test Cases...\n');
    
    try {
        const twoSum = await getSolution();
        const failedTests = [];
        
        for (let i = 0; i < testCases.length; i++) {
            const testCase = testCases[i];
            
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
    console.log(`Total Tests: ${testCases.length}`);
    console.log(`Passed: ${testCases.length - failedTests.length}`);
    console.log(`Failed: ${failedTests.length}`);
    
    if (failedTests.length === 0) {
        console.log('🎉 All tests passed! Your solution is working correctly.');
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
    runTests().catch(console.error);
}

module.exports = { testCases, runTests };