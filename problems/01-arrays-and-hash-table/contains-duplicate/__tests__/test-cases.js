/**
 * Test cases for Contains Duplicate problem
 * 
 * You can modify these test cases to test your solution locally before running the full test suite.
 * These are basic test cases for debugging and validation.
 */

const { getSolution } = require('./test-helper');

const testCases = [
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
    {
        input: {
            nums: []
        },
        expected: false,
        description: "Empty array: no elements"
    },
    {
        input: {
            nums: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
        },
        expected: false,
        description: "Large array: all unique numbers"
    }
];

/**
 * Run test cases for debugging and validation
 */
async function runTests() {
    console.log('🧪 Running Contains Duplicate Test Cases...\n');
    
    try {
        const containsDuplicate = await getSolution();
        const failedTests = [];
        
        for (let i = 0; i < testCases.length; i++) {
            const testCase = testCases[i];
            
            try {
                const result = containsDuplicate(testCase.input.nums);
                
                if (result === testCase.expected) {
                    console.log(`✅ Test ${i + 1}: ${testCase.description}`);
                    console.log(`   Input: nums = [${testCase.input.nums.join(', ')}]`);
                    console.log(`   Output: ${result}\n`);
                } else {
                    console.log(`❌ Test ${i + 1}: ${testCase.description}`);
                    console.log(`   Input: nums = [${testCase.input.nums.join(', ')}]`);
                    console.log(`   Expected: ${testCase.expected}, Got: ${result}\n`);
                    failedTests.push(testCase);
                }
            } catch (error) {
                console.log(`❌ Test ${i + 1}: ${testCase.description}`);
                console.log(`   Input: nums = [${testCase.input.nums.join(', ')}]`);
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
                console.log(`   Input: nums = [${test.input.nums.join(', ')}]`);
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
    runTests().catch(console.error);
}

module.exports = { testCases, runTests };