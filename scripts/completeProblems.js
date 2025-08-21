#!/usr/bin/env node

/**
 * Complete the remaining problem files for Arrays & Hashing
 */

const fs = require('fs');
const path = require('path');

const problems = [
    {
        name: 'valid-anagram',
        title: 'Valid Anagram',
        difficulty: 'Medium',
        description: 'Given two strings s and t, return true if t is an anagram of s, and false otherwise.',
        examples: [
            'Input: s = "anagram", t = "nagaram"\nOutput: true',
            'Input: s = "rat", t = "car"\nOutput: false'
        ],
        constraints: [
            '1 <= s.length, t.length <= 5 * 10⁴',
            's and t consist of lowercase English letters.'
        ]
    },
    {
        name: 'group-anagrams',
        title: 'Group Anagrams',
        difficulty: 'Medium',
        description: 'Given an array of strings strs, group the anagrams together. You can return the answer in any order.',
        examples: [
            'Input: strs = ["eat","tea","tan","ate","nat","bat"]\nOutput: [["bat"],["nat","tan"],["ate","eat","tea"]]'
        ],
        constraints: [
            '1 <= strs.length <= 10⁴',
            '0 <= strs[i].length <= 100',
            'strs[i] consists of lowercase English letters.'
        ]
    },
    {
        name: 'top-k-frequent-elements',
        title: 'Top K Frequent Elements',
        difficulty: 'Medium',
        description: 'Given an integer array nums and an integer k, return the k most frequent elements. You may return the answer in any order.',
        examples: [
            'Input: nums = [1,1,1,2,2,3], k = 2\nOutput: [1,2]'
        ],
        constraints: [
            '1 <= nums.length <= 10⁵',
            '-10⁴ <= nums[i] <= 10⁴',
            'k is in the range [1, number of distinct elements in the array].'
        ]
    },
    {
        name: 'product-of-array-except-self',
        title: 'Product of Array Except Self',
        difficulty: 'Medium',
        description: 'Given an integer array nums, return an array output such that output[i] is equal to the product of all the elements of nums except nums[i].',
        examples: [
            'Input: nums = [1,2,3,4]\nOutput: [24,12,8,6]'
        ],
        constraints: [
            '2 <= nums.length <= 10⁵',
            '-30 <= nums[i] <= 30',
            'The product of any prefix or suffix of nums is guaranteed to fit in a 32-bit integer.'
        ]
    },
    {
        name: 'valid-sudoku',
        title: 'Valid Sudoku',
        difficulty: 'Medium',
        description: 'Determine if a 9 x 9 Sudoku board is valid. Only the filled cells need to be validated.',
        examples: [
            'Input: board = [["5","3",".",".","7",".",".",".","."],["6",".",".","1","9","5",".",".","."],[".","9","8",".",".",".",".","6","."],["8",".",".",".","6",".",".",".","3"],["4",".",".","8",".","3",".",".","1"],["7",".",".",".","2",".",".",".","6"],[".","6",".",".",".",".","2","8","."],[".",".",".","4","1","9",".",".","5"],[".",".",".",".","8",".",".","7","9"]]\nOutput: true'
        ],
        constraints: [
            'board.length == 9',
            'board[i].length == 9',
            'board[i][j] is a digit or \'.\'.'
        ]
    },
    {
        name: 'encode-and-decode-strings',
        title: 'Encode and Decode Strings',
        difficulty: 'Medium',
        description: 'Design an algorithm to encode a list of strings to a single string and decode that string to the original list of strings.',
        examples: [
            'Input: ["lint","code","love","you"]\nEncoded string: "lint#code#love#you"',
            'Output: ["lint","code","love","you"]'
        ],
        constraints: [
            '0 <= strs.length <= 200',
            '0 <= strs[i].length <= 200',
            'strs[i] contains only lowercase English letters.'
        ]
    },
    {
        name: 'longest-consecutive-sequence',
        title: 'Longest Consecutive Sequence',
        difficulty: 'Medium',
        description: 'Given an unsorted array of integers nums, return the length of the longest consecutive elements sequence.',
        examples: [
            'Input: nums = [100,4,200,1,3,2]\nOutput: 4'
        ],
        constraints: [
            '0 <= nums.length <= 10⁵',
            '-10⁹ <= nums[i] <= 10⁹'
        ]
    }
];

function createProblemFiles(problem) {
    const problemDir = path.join(__dirname, `../problems/01-arrays-and-hash-table/${problem.name}`);
    const functionName = problem.name.split('-').map((word, index) => 
        index === 0 ? word : word.charAt(0).toUpperCase() + word.slice(1)
    ).join('');

    // Create solution.ts if not exists
    const solutionPath = path.join(problemDir, 'solution.ts');
    if (!fs.existsSync(solutionPath)) {
        const solutionContent = `/**
 * ${problem.title}
 * 
 * ${problem.description}
 */

/**
 * Solution template - To be implemented by the student
 */
function ${functionName}(input: any): any {
    // TODO: Implement your solution here
    throw new Error("Solution not implemented yet. Please implement the ${functionName} function.");
}

export default ${functionName};
`;
        fs.writeFileSync(solutionPath, solutionContent);
    }

    // Create problem.md if not exists
    const problemPath = path.join(problemDir, 'problem.md');
    if (!fs.existsSync(problemPath)) {
        const problemContent = `# ${problem.title}

## 问题描述

${problem.description}

## English Description

${problem.description}

## 示例

${problem.examples.map((example, index) => `### 示例 ${index + 1}
**输入**: ${example.split('\n')[0].replace('Input: ', '')}  
**输出**: ${example.split('\n')[1].replace('Output: ', '')}`).join('\n\n')}

## 约束条件

${problem.constraints.map((constraint, index) => `${index + 1}. ${constraint}`).join('\n')}

## 提示

- Can you solve this problem efficiently?
- Consider using appropriate data structures.

## 相关知识点

- [ ] 数据结构选择
- [ ] 算法优化
- [ ] 边界条件处理
`;
        fs.writeFileSync(problemPath, problemContent);
    }

    // Create test-cases.ts if not exists
    const testPath = path.join(problemDir, 'test-cases.ts');
    if (!fs.existsSync(testPath)) {
        const testContent = `/**
 * Test cases for ${problem.title}
 */

import ${functionName} from './solution';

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
    console.log('Running Test Cases for ${problem.title}...\\n');
    
    let passed = 0;
    let failed = 0;
    
    for (let i = 0; i < testCases.length; i++) {
        const testCase = testCases[i];
        
        try {
            const result = ${functionName}(testCase.input);
            
            if (JSON.stringify(result) === JSON.stringify(testCase.expected)) {
                console.log(\`✅ Test \${i + 1}: \${testCase.description}\`);
                console.log(\`   Input: \${JSON.stringify(testCase.input)}\`);
                console.log(\`   Output: \${JSON.stringify(result)}\\n\`);
                passed++;
            } else {
                console.log(\`❌ Test \${i + 1}: \${testCase.description}\`);
                console.log(\`   Input: \${JSON.stringify(testCase.input)}\`);
                console.log(\`   Expected: \${JSON.stringify(testCase.expected)}, Got: \${JSON.stringify(result)}\\n\`);
                failed++;
            }
        } catch (error) {
            console.log(\`❌ Test \${i + 1}: \${testCase.description}\`);
            console.log(\`   Input: \${JSON.stringify(testCase.input)}\`);
            console.log(\`   Error: \${(error as Error).message}\\n\`);
            failed++;
        }
    }
    
    console.log(\`Test Results: \${passed} passed, \${failed} failed\`);
    console.log(\`Total Tests: \${testCases.length}\`);
}

if (require.main === module) {
    runTestCases();
}

export { testCases, runTestCases };
`;
        fs.writeFileSync(testPath, testContent);
    }

    // Create commit-cases.ts if not exists
    const commitPath = path.join(problemDir, 'commit-cases.ts');
    if (!fs.existsSync(commitPath)) {
        const commitContent = `/**
 * Commit test cases for ${problem.title}
 */

import ${functionName} from './solution';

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
    console.log('🔍 Running Commit Test Cases for ${problem.title}...\\n');
    
    const failedTests: TestCase[] = [];
    
    for (let i = 0; i < commitTestCases.length; i++) {
        const testCase = commitTestCases[i];
        
        try {
            const result = ${functionName}(testCase.input);
            
            if (JSON.stringify(result) === JSON.stringify(testCase.expected)) {
                console.log(\`✅ Test \${i + 1}: \${testCase.description}\`);
                console.log(\`   Input: \${JSON.stringify(testCase.input)}\`);
                console.log(\`   Output: \${JSON.stringify(result)}\\n\`);
            } else {
                console.log(\`❌ Test \${i + 1}: \${testCase.description}\`);
                console.log(\`   Input: \${JSON.stringify(testCase.input)}\`);
                console.log(\`   Expected: \${JSON.stringify(testCase.expected)}, Got: \${JSON.stringify(result)}\\n\`);
                failedTests.push(testCase);
            }
        } catch (error) {
            console.log(\`❌ Test \${i + 1}: \${testCase.description}\`);
            console.log(\`   Input: \${JSON.stringify(testCase.input)}\`);
            console.log(\`   Error: \${(error as Error).message}\\n\`);
            failedTests.push(testCase);
        }
    }
    
    console.log(\`\\n📊 Final Results:\`);
    console.log(\`Total Tests: \${commitTestCases.length}\`);
    console.log(\`Passed: \${commitTestCases.length - failedTests.length}\`);
    console.log(\`Failed: \${failedTests.length}\`);
    
    if (failedTests.length === 0) {
        console.log('🎉 All commit tests passed!');
        return true;
    } else {
        console.log('\\n🚨 Failed Test Cases Summary:');
        failedTests.forEach((test, index) => {
            console.log(\`\${index + 1}. \${test.description}\`);
            console.log(\`   Input: \${JSON.stringify(test.input)}\`);
            console.log(\`   Expected: \${JSON.stringify(test.expected)}\\n\`);
        });
        return false;
    }
}

if (require.main === module) {
    runCommitTests();
}

export { commitTestCases, runCommitTests };
`;
        fs.writeFileSync(commitPath, commitContent);
    }

    console.log(`✅ Completed problem: ${problem.name}`);
}

// Complete all remaining problems
problems.forEach(problem => {
    createProblemFiles(problem);
});

console.log('🎉 All Arrays & Hashing problems completed!');