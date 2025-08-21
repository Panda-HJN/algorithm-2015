/**
 * Test cases for Encode and Decode Strings problem
 * 
 * You can modify these test cases to test your solution locally before running the full test suite.
 * These are basic test cases for debugging and validation.
 */

const { getSolution } = require('./test-helper');

const testCases = [
    {
        input: {
            strs: ["hello", "world"]
        },
        expected: ["hello", "world"],
        description: "Basic case: two regular strings"
    },
    {
        input: {
            strs: []
        },
        expected: [],
        description: "Empty list: no strings"
    },
    {
        input: {
            strs: ["a"]
        },
        expected: ["a"],
        description: "Single string: one character"
    },
    {
        input: {
            strs: ["", ""]
        },
        expected: ["", ""],
        description: "Empty strings: two empty strings"
    },
    {
        input: {
            strs: ["abc", "def", "ghi"]
        },
        expected: ["abc", "def", "ghi"],
        description: "Multiple strings: three regular strings"
    }
];

/**
 * Run test cases for debugging and validation
 */
async function runTests() {
    console.log('🧪 Running Encode and Decode Strings Test Cases...\n');
    
    try {
        const { encode, decode } = await getSolution();
        const failedTests = [];
        
        for (let i = 0; i < testCases.length; i++) {
            const testCase = testCases[i];
            
            try {
                // Test encode then decode
                const encoded = encode(testCase.input.strs);
                const decoded = decode(encoded);
                
                const passed = JSON.stringify(decoded) === JSON.stringify(testCase.expected);
                
                if (passed) {
                    console.log(`✅ Test ${i + 1}: ${testCase.description}`);
                    console.log(`   Input: strs = [${testCase.input.strs.map(s => `"${s}"`).join(', ')}]`);
                    console.log(`   Encoded: "${encoded}"`);
                    console.log(`   Decoded: [${decoded.map(s => `"${s}"`).join(', ')}]\n`);
                } else {
                    console.log(`❌ Test ${i + 1}: ${testCase.description}`);
                    console.log(`   Input: strs = [${testCase.input.strs.map(s => `"${s}"`).join(', ')}]`);
                    console.log(`   Encoded: "${encoded}"`);
                    console.log(`   Expected: [${testCase.expected.map(s => `"${s}"`).join(', ')}], Got: [${decoded.map(s => `"${s}"`).join(', ')}]\n`);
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
                console.log(`   Expected: [${test.expected.map(s => `"${s}"`).join(', ')}]\n`);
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