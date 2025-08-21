/**
 * Commit test cases for Product of Array Except Self
 */

import productOfArrayExceptSelf from './solution';

interface TestCase {
    input: any;
    expected: any;
    description: string;
}

const commitTestCases: TestCase[] = [
    {
        input: {},
        expected: {},
        description: "Commit test case 1"
    }
];

function runCommitTests() {
    console.log('🔍 Running Commit Test Cases for Product of Array Except Self...\n');
    
    const failedTests: TestCase[] = [];
    
    for (let i = 0; i < commitTestCases.length; i++) {
        const testCase = commitTestCases[i];
        
        try {
            const result = productOfArrayExceptSelf(testCase.input);
            
            if (JSON.stringify(result) === JSON.stringify(testCase.expected)) {
                console.log(`✅ Test ${i + 1}: ${testCase.description}`);
                console.log(`   Input: ${JSON.stringify(testCase.input)}`);
                console.log(`   Output: ${JSON.stringify(result)}\n`);
            } else {
                console.log(`❌ Test ${i + 1}: ${testCase.description}`);
                console.log(`   Input: ${JSON.stringify(testCase.input)}`);
                console.log(`   Expected: ${JSON.stringify(testCase.expected)}, Got: ${JSON.stringify(result)}\n`);
                failedTests.push(testCase);
            }
        } catch (error) {
            console.log(`❌ Test ${i + 1}: ${testCase.description}`);
            console.log(`   Input: ${JSON.stringify(testCase.input)}`);
            console.log(`   Error: ${(error as Error).message}\n`);
            failedTests.push(testCase);
        }
    }
    
    console.log(`\n📊 Final Results:`);
    console.log(`Total Tests: ${commitTestCases.length}`);
    console.log(`Passed: ${commitTestCases.length - failedTests.length}`);
    console.log(`Failed: ${failedTests.length}`);
    
    if (failedTests.length === 0) {
        console.log('🎉 All commit tests passed!');
        return true;
    } else {
        console.log('\n🚨 Failed Test Cases Summary:');
        failedTests.forEach((test, index) => {
            console.log(`${index + 1}. ${test.description}`);
            console.log(`   Input: ${JSON.stringify(test.input)}`);
            console.log(`   Expected: ${JSON.stringify(test.expected)}\n`);
        });
        return false;
    }
}

if (require.main === module) {
    runCommitTests();
}

export { commitTestCases, runCommitTests };
