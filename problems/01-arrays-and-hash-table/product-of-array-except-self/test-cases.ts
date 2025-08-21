/**
 * Test cases for Product of Array Except Self
 */

import productOfArrayExceptSelf from './solution';

interface TestCase {
    input: any;
    expected: any;
    description: string;
}

const testCases: TestCase[] = [
    {
        input: {},
        expected: {},
        description: "Basic test case"
    }
];

function runTestCases() {
    console.log('Running Test Cases for Product of Array Except Self...\n');
    
    let passed = 0;
    let failed = 0;
    
    for (let i = 0; i < testCases.length; i++) {
        const testCase = testCases[i];
        
        try {
            const result = productOfArrayExceptSelf(testCase.input);
            
            if (JSON.stringify(result) === JSON.stringify(testCase.expected)) {
                console.log(`✅ Test ${i + 1}: ${testCase.description}`);
                console.log(`   Input: ${JSON.stringify(testCase.input)}`);
                console.log(`   Output: ${JSON.stringify(result)}\n`);
                passed++;
            } else {
                console.log(`❌ Test ${i + 1}: ${testCase.description}`);
                console.log(`   Input: ${JSON.stringify(testCase.input)}`);
                console.log(`   Expected: ${JSON.stringify(testCase.expected)}, Got: ${JSON.stringify(result)}\n`);
                failed++;
            }
        } catch (error) {
            console.log(`❌ Test ${i + 1}: ${testCase.description}`);
            console.log(`   Input: ${JSON.stringify(testCase.input)}`);
            console.log(`   Error: ${(error as Error).message}\n`);
            failed++;
        }
    }
    
    console.log(`Test Results: ${passed} passed, ${failed} failed`);
    console.log(`Total Tests: ${testCases.length}`);
}

if (require.main === module) {
    runTestCases();
}

export { testCases, runTestCases };
