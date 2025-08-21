#!/usr/bin/env ts-node

/**
 * Script to generate all Arrays & Hashing problems
 */

import * as fs from 'fs';
import * as path from 'path';

interface Problem {
    name: string;
    title: string;
    difficulty: 'Easy' | 'Medium';
    description: string;
    examples: string[];
    constraints: string[];
    hints: string[];
    concepts: string[];
}

const problems: Problem[] = [
    {
        name: 'valid-anagram',
        title: 'Valid Anagram',
        difficulty: 'Easy',
        description: 'Given two strings s and t, return true if t is an anagram of s, and false otherwise.',
        examples: [
            'Input: s = "anagram", t = "nagaram"\nOutput: true',
            'Input: s = "rat", t = "car"\nOutput: false'
        ],
        constraints: [
            '1 <= s.length, t.length <= 5 * 10⁴',
            's and t consist of lowercase English letters.'
        ],
        hints: [
            'What operations can you perform on strings to check if they are anagrams?',
            'Consider sorting or character frequency counting.'
        ],
        concepts: ['字符串比较', '字符频率统计', '排序']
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
        ],
        hints: [
            'How can you efficiently group anagrams?',
            'Consider using a hash map with a key that represents an anagram group.'
        ],
        concepts: ['分组', '哈希表', '字符串排序']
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
        ],
        hints: [
            'How can you count the frequency of each element?',
            'What data structure can help you get the top k frequent elements efficiently?'
        ],
        concepts: ['频率统计', '堆', '桶排序']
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
        ],
        hints: [
            'Can you solve the problem without division?',
            'Consider using prefix and suffix product arrays.'
        ],
        concepts: ['前缀后缀积', '数组操作', '空间优化']
    },
    {
        name: 'valid-sudoku',
        title: 'Valid Sudoku',
        difficulty: 'Medium',
        description: 'Determine if a 9 x 9 Sudoku board is valid. Only the filled cells need to be validated according to the following rules.',
        examples: [
            'Input: board =\n [["5","3",".",".","7",".",".",".","."],\n  ["6",".",".","1","9","5",".",".","."],\n  [".","9","8",".",".",".",".","6","."],\n  ["8",".",".",".","6",".",".",".","3"],\n  ["4",".",".","8",".","3",".",".","1"],\n  ["7",".",".",".","2",".",".",".","6"],\n  [".","6",".",".",".",".","2","8","."],\n  [".",".",".","4","1","9",".",".","5"],\n  [".",".",".",".","8",".",".","7","9"]]\nOutput: true'
        ],
        constraints: [
            'board.length == 9',
            'board[i].length == 9',
            'board[i][j] is a digit or \'.\'.'
        ],
        hints: [
            'How can you check for duplicates in rows, columns, and 3x3 sub-boxes?',
            'Consider using sets or arrays to track seen numbers.'
        ],
        concepts: ['数独验证', '矩阵遍历', '集合操作']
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
        ],
        hints: [
            'How can you handle strings that contain delimiters?',
            'Consider using a length prefix or escape characters.'
        ],
        concepts: ['字符串编码', '设计问题', '字符串分割']
    },
    {
        name: 'longest-consecutive-sequence',
        title: 'Longest Consecutive Sequence',
        difficulty: 'Medium',
        description: 'Given an unsorted array of integers nums, return the length of the longest consecutive elements sequence.',
        examples: [
            'Input: nums = [100,4,200,1,3,2]\nOutput: 4',
            'Explanation: The longest consecutive elements sequence is [1, 2, 3, 4].'
        ],
        constraints: [
            '0 <= nums.length <= 10⁵',
            '-10⁹ <= nums[i] <= 10⁹'
        ],
        hints: [
            'Can you solve this in O(n) time?',
            'Consider using a hash set to achieve O(1) lookups.'
        ],
        concepts: ['连续序列', '哈希集合', '线性时间复杂度']
    }
];

function createProblem(problem: Problem) {
    const problemDir = path.join(__dirname, `../problems/01-arrays-and-hash-table/${problem.name}`);
    
    if (fs.existsSync(problemDir)) {
        console.log(`⚠️  Problem directory already exists: ${problemDir}`);
        return false;
    }
    
    // Create the directory
    fs.mkdirSync(problemDir, { recursive: true });
    
    // Create problem.md
    const problemMdContent = `# ${problem.title}

## 问题描述

${problem.description}

## English Description

${problem.description}

## 示例

${problem.examples.map((example, index) => `### 示例 ${index + 1}
**输入**: ${example.split('\n')[0].replace('Input: ', '')}  
**输出**: ${example.split('\n')[1].replace('Output: ', '')}  
**解释**: ${example.split('\n')[2]?.replace('Explanation: ', '') || ''}`).join('\n\n')}

## 约束条件

${problem.constraints.map((constraint, index) => `${index + 1}. ${constraint}`).join('\n')}

## 提示

${problem.hints.map((hint, index) => `${index + 1}. ${hint}`).join('\n')}

## 相关知识点

${problem.concepts.map((concept, index) => `- [ ] ${concept}`).join('\n')}
`;
    
    fs.writeFileSync(path.join(problemDir, 'problem.md'), problemMdContent);
    
    // Create solution.ts
    const functionName = problem.name.split('-').map((word, index) => 
        index === 0 ? word : word.charAt(0).toUpperCase() + word.slice(1)
    ).join('');
    
    const solutionTsContent = `/**
 * ${problem.title}
 * 
 * ${problem.description}
 */

/**
 * Solution template - To be implemented by the student
 * 
 * @param input - Input data
 * @return Result
 */
function ${functionName}(input: any): any {
    // TODO: Implement your solution here
    throw new Error("Solution not implemented yet. Please implement the ${functionName} function.");
}

// Export the function for testing
export default ${functionName};
`;
    
    fs.writeFileSync(path.join(problemDir, 'solution.ts'), solutionTsContent);
    
    // Create test-cases.ts
    const testCasesContent = `/**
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

/**
 * Run test cases locally
 */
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

// Run tests if this file is executed directly
if (require.main === module) {
    runTestCases();
}

export { testCases, runTestCases };
`;
    
    fs.writeFileSync(path.join(problemDir, 'test-cases.ts'), testCasesContent);
    
    // Create commit-cases.ts
    const commitCasesContent = `/**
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
    },
    {
        input: {},
        expected: {},
        description: "Commit test case 2"
    }
];

/**
 * Run commit test cases for final validation
 */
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
        console.log('🎉 All commit tests passed! Solution is ready for submission.');
        return true;
    } else {
        console.log('\\n🚨 Failed Test Cases Summary:');
        failedTests.forEach((test, index) => {
            console.log(\`\${index + 1}. \${test.description}\`);
            console.log(\`   Input: \${JSON.stringify(test.input)}\`);
            console.log(\`   Expected: \${JSON.stringify(test.expected)}\\n\`);
        });
        console.log('⚠️  Some tests failed. Please review and fix your solution.');
        return false;
    }
}

// Run tests if this file is executed directly
if (require.main === module) {
    runCommitTests();
}

export { commitTestCases, runCommitTests };
`;
    
    fs.writeFileSync(path.join(problemDir, 'commit-cases.ts'), commitCasesContent);
    
    console.log(`✅ Problem '${problem.name}' created successfully at: ${problemDir}`);
    return true;
}

function main() {
    console.log('🚀 Generating Arrays & Hashing problems...\n');
    
    let created = 0;
    let skipped = 0;
    
    problems.forEach(problem => {
        if (createProblem(problem)) {
            created++;
        } else {
            skipped++;
        }
    });
    
    console.log(`\n📊 Generation Summary:`);
    console.log(`Created: ${created} problems`);
    console.log(`Skipped: ${skipped} problems (already exist)`);
    console.log(`Total: ${problems.length} problems`);
}

if (require.main === module) {
    main();
}

export { createProblem };