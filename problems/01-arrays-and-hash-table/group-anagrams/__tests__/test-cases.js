/**
 * Test cases for Group Anagrams problem
 * 
 * You can modify these test cases to test your solution locally before running the full test suite.
 * These are basic test cases for debugging and validation.
 */

const { getSolution } = require('./test-helper');

const testCases = [
    {
        input: {
            strs: ["eat","tea","tan","ate","nat","bat"]
        },
        expected: [["bat"],["nat","tan"],["ate","eat","tea"]],
        description: "Basic case: multiple anagram groups"
    },
    {
        input: {
            strs: [""]
        },
        expected: [[""]],
        description: "Empty string: single empty string"
    },
    {
        input: {
            strs: ["a"]
        },
        expected: [["a"]],
        description: "Single character: single letter"
    },
    {
        input: {
            strs: ["", ""]
        },
        expected: [["", ""]],
        description: "Multiple empty strings: two empty strings"
    },
    {
        input: {
            strs: ["abc", "cba", "bac", "xyz", "zyx"]
        },
        expected: [["abc", "cba", "bac"], ["xyz", "zyx"]],
        description: "Multiple groups: two anagram groups"
    }
];

/**
 * Run test cases for debugging and validation
 */
async function runTests() {
    console.log('🧪 Running Group Anagrams Test Cases...\n');
    
    try {
        const groupAnagrams = await getSolution();
        const failedTests = [];
        
        for (let i = 0; i < testCases.length; i++) {
            const testCase = testCases[i];
            
            try {
                const result = groupAnagrams(testCase.input.strs);
                
                // Normalize the result for comparison (sort each group and sort the array of groups)
                const normalizedResult = result.map(group => group.sort()).sort((a, b) => a.length - b.length || a[0].localeCompare(b[0]));
                const normalizedExpected = testCase.expected.map(group => group.sort()).sort((a, b) => a.length - b.length || a[0].localeCompare(b[0]));
                
                const passed = JSON.stringify(normalizedResult) === JSON.stringify(normalizedExpected);
                
                if (passed) {
                    console.log(`✅ Test ${i + 1}: ${testCase.description}`);
                    console.log(`   Input: strs = [${testCase.input.strs.map(s => `"${s}"`).join(', ')}]`);
                    console.log(`   Output: [${result.map(group => `[${group.map(s => `"${s}"`).join(', ')}]`).join(', ')}]\n`);
                } else {
                    console.log(`❌ Test ${i + 1}: ${testCase.description}`);
                    console.log(`   Input: strs = [${testCase.input.strs.map(s => `"${s}"`).join(', ')}]`);
                    console.log(`   Expected: [${testCase.expected.map(group => `[${group.map(s => `"${s}"`).join(', ')}]`).join(', ')}]`);
                    console.log(`   Got: [${result.map(group => `[${group.map(s => `"${s}"`).join(', ')}]`).join(', ')}]\n`);
                    failedTests.push(testCase);
                }
            } catch (error) {
                console.log(`❌ Test ${i + 1}: ${testCase.description}`);
                console.log(`   Input: strs = [${testCase.input.strs.map(s => `"${s}"`).join(', ')}]`);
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
                console.log(`   Input: strs = [${test.input.strs.map(s => `"${s}"`).join(', ')}]`);
                console.log(`   Expected: [${test.expected.map(group => `[${group.map(s => `"${s}"`).join(', ')}]`).join(', ')}]\n`);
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