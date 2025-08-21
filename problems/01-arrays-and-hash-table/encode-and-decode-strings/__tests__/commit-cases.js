/**
 * Commit test cases for Encode and Decode Strings problem
 * 
 * This file contains comprehensive test cases for final validation and scoring.
 * These cases cover various scenarios including edge cases and complex situations.
 */

const { getSolution } = require('./test-helper');

const commitTestCases = [
    // Basic cases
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
    },
    
    // Edge cases
    {
        input: {
            strs: ["", "a", ""]
        },
        expected: ["", "a", ""],
        description: "Mixed empty and non-empty strings"
    },
    {
        input: {
            strs: [" "]
        },
        expected: [" "],
        description: "Space character: single space"
    },
    {
        input: {
            strs: ["a", "b", "c", "d", "e"]
        },
        expected: ["a", "b", "c", "d", "e"],
        description: "Small strings: single character strings"
    },
    
    // Complex cases
    {
        input: {
            strs: ["hello", "", "world", ""]
        },
        expected: ["hello", "", "world", ""],
        description: "Complex empty pattern: multiple empty strings"
    },
    {
        input: {
            strs: ["a", "aa", "aaa", "aaaa"]
        },
        expected: ["a", "aa", "aaa", "aaaa"],
        description: "Varying lengths: different string lengths"
    },
    {
        input: {
            strs: ["test", "test", "test"]
        },
        expected: ["test", "test", "test"],
        description: "Duplicate strings: identical strings"
    },
    
    // Large strings
    {
        input: {
            strs: ["a".repeat(200), "b".repeat(200)]
        },
        expected: ["a".repeat(200), "b".repeat(200)],
        description: "Maximum length strings: 200 character strings"
    },
    
    // Stress test cases
    {
        input: {
            strs: Array.from({length: 200}, (_, i) => `str${i}`)
        },
        expected: Array.from({length: 200}, (_, i) => `str${i}`),
        description: "Maximum number of strings: 200 strings"
    },
    {
        input: {
            strs: Array(100).fill("")
        },
        expected: Array(100).fill(""),
        description: "All empty strings: 100 empty strings"
    },
    
    // Special characters
    {
        input: {
            strs: ["hello world", "test-case", "snake_case"]
        },
        expected: ["hello world", "test-case", "snake_case"],
        description: "Special characters: spaces and hyphens"
    },
    {
        input: {
            strs: ["123", "456", "789"]
        },
        expected: ["123", "456", "789"],
        description: "Numeric strings: numbers as strings"
    }
];

/**
 * Run commit test cases for final validation
 */
async function runCommitTests() {
    console.log('🔍 Running Encode and Decode Strings Commit Test Cases...\n');
    
    try {
        const { encode, decode } = await getSolution();
        const failedTests = [];
        
        for (let i = 0; i < commitTestCases.length; i++) {
            const testCase = commitTestCases[i];
            
            try {
                // Test encode then decode
                const encoded = encode(testCase.input.strs);
                const decoded = decode(encoded);
                
                const passed = JSON.stringify(decoded) === JSON.stringify(testCase.expected);
                
                if (passed) {
                    console.log(`✅ Test ${i + 1}: ${testCase.description}`);
                    console.log(`   Input: [${testCase.input.strs.slice(0, 3).map(s => `"${s}"`).join(', ')}${testCase.input.strs.length > 3 ? '...' : ''}]`);
                    console.log(`   Encoded length: ${encoded.length}`);
                    console.log(`   Decoded: [${decoded.slice(0, 3).map(s => `"${s}"`).join(', ')}${decoded.length > 3 ? '...' : ''}]\n`);
                } else {
                    console.log(`❌ Test ${i + 1}: ${testCase.description}`);
                    console.log(`   Input: [${testCase.input.strs.slice(0, 3).map(s => `"${s}"`).join(', ')}${testCase.input.strs.length > 3 ? '...' : ''}]`);
                    console.log(`   Expected: [${testCase.expected.slice(0, 3).map(s => `"${s}"`).join(', ')}${testCase.expected.length > 3 ? '...' : ''}]`);
                    console.log(`   Got: [${decoded.slice(0, 3).map(s => `"${s}"`).join(', ')}${decoded.length > 3 ? '...' : ''}]\n`);
                    failedTests.push(testCase);
                }
            } catch (error) {
                console.log(`❌ Test ${i + 1}: ${testCase.description}`);
                console.log(`   Input: [${testCase.input.strs.slice(0, 3).map(s => `"${s}"`).join(', ')}${testCase.input.strs.length > 3 ? '...' : ''}]`);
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
                console.log(`   Input: [${test.input.strs.slice(0, 3).map(s => `"${s}"`).join(', ')}${test.input.strs.length > 3 ? '...' : ''}]`);
                console.log(`   Expected: [${test.expected.slice(0, 3).map(s => `"${s}"`).join(', ')}${test.expected.length > 3 ? '...' : ''}]\n`);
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