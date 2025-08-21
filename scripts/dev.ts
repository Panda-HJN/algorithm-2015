#!/usr/bin/env ts-node

/**
 * Development script for the NeetCode learning project
 * This script provides useful development utilities and information
 */

import * as fs from 'fs';
import * as path from 'path';

interface ProblemInfo {
    name: string;
    path: string;
    module: string;
    difficulty?: string;
    description?: string;
}

// Array of Arrays & Hashing problems
const arraysAndHashingProblems = [
    {
        name: 'two-sum',
        title: 'Two Sum',
        difficulty: 'Easy',
        description: 'Given an array of integers, return indices of the two numbers that add up to target.'
    },
    {
        name: 'contains-duplicate',
        title: 'Contains Duplicate',
        difficulty: 'Easy',
        description: 'Given an integer array nums, return true if any value appears at least twice in the array.'
    },
    {
        name: 'valid-anagram',
        title: 'Valid Anagram',
        difficulty: 'Easy',
        description: 'Given two strings s and t, return true if t is an anagram of s, and false otherwise.'
    },
    {
        name: 'group-anagrams',
        title: 'Group Anagrams',
        difficulty: 'Medium',
        description: 'Given an array of strings strs, group the anagrams together.'
    },
    {
        name: 'top-k-frequent-elements',
        title: 'Top K Frequent Elements',
        difficulty: 'Medium',
        description: 'Given an integer array nums and an integer k, return the k most frequent elements.'
    },
    {
        name: 'product-of-array-except-self',
        title: 'Product of Array Except Self',
        difficulty: 'Medium',
        description: 'Given an integer array nums, return an array output such that output[i] is equal to the product of all the elements of nums except nums[i].'
    },
    {
        name: 'valid-sudoku',
        title: 'Valid Sudoku',
        difficulty: 'Medium',
        description: 'Determine if a 9 x 9 Sudoku board is valid. Only the filled cells need to be validated.'
    },
    {
        name: 'encode-and-decode-strings',
        title: 'Encode and Decode Strings',
        difficulty: 'Medium',
        description: 'Design an algorithm to encode a list of strings to a single string and decode that string to the original list of strings.'
    },
    {
        name: 'longest-consecutive-sequence',
        title: 'Longest Consecutive Sequence',
        difficulty: 'Medium',
        description: 'Given an unsorted array of integers nums, return the length of the longest consecutive elements sequence.'
    }
];

// Function to check if a problem directory exists
function problemExists(problemName: string): boolean {
    const problemPath = path.join(__dirname, `../problems/01-arrays-and-hash-table/${problemName}`);
    return fs.existsSync(problemPath);
}

// Function to create a new problem
function createProblem(problemInfo: ProblemInfo) {
    const problemDir = path.join(__dirname, `../problems/01-arrays-and-hash-table/${problemInfo.name}`);
    
    if (fs.existsSync(problemDir)) {
        console.log(`❌ Problem directory already exists: ${problemDir}`);
        return false;
    }
    
    // Create the directory
    fs.mkdirSync(problemDir, { recursive: true });
    
    // Create problem.md
    const problemMdContent = `# ${problemInfo.title}

## 问题描述

${problemInfo.description}

## English Description

${problemInfo.description}

## 示例

### 示例 1
**输入**: [example input]  
**输出**: [example output]  
**解释**: [explanation]

## 约束条件

- [constraint 1]
- [constraint 2]

## 提示

- [hint 1]
- [hint 2]

## 相关知识点

- [related concept 1]
- [related concept 2]
`;
    
    fs.writeFileSync(path.join(problemDir, 'problem.md'), problemMdContent);
    
    // Create solution.ts
    const solutionTsContent = `/**
 * ${problemInfo.title}
 * 
 * ${problemInfo.description}
 */

/**
 * Solution template - To be implemented by the student
 */
function ${problemInfo.name.replace(/-([a-z])/g, (_, letter) => letter.toUpperCase())}(input: any): any {
    // TODO: Implement your solution here
    throw new Error("Solution not implemented yet. Please implement the function.");
}

// Export the function for testing
export default ${problemInfo.name.replace(/-([a-z])/g, (_, letter) => letter.toUpperCase())};
`;
    
    fs.writeFileSync(path.join(problemDir, 'solution.ts'), solutionTsContent);
    
    // Create test-cases.ts
    const testCasesContent = `/**
 * Test cases for ${problemInfo.title}
 */

import ${problemInfo.name.replace(/-([a-z])/g, (_, letter) => letter.toUpperCase())} from './solution';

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
    console.log('Running Test Cases for ${problemInfo.title}...\\n');
    
    let passed = 0;
    let failed = 0;
    
    for (let i = 0; i < testCases.length; i++) {
        const testCase = testCases[i];
        
        try {
            const result = ${problemInfo.name.replace(/-([a-z])/g, (_, letter) => letter.toUpperCase())}(testCase.input);
            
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
 * Commit test cases for ${problemInfo.title}
 */

import ${problemInfo.name.replace(/-([a-z])/g, (_, letter) => letter.toUpperCase())} from './solution';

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
    console.log('🔍 Running Commit Test Cases for ${problemInfo.title}...\\n');
    
    const failedTests: TestCase[] = [];
    
    for (let i = 0; i < commitTestCases.length; i++) {
        const testCase = commitTestCases[i];
        
        try {
            const result = ${problemInfo.name.replace(/-([a-z])/g, (_, letter) => letter.toUpperCase())}(testCase.input);
            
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
    
    console.log(`✅ Problem '${problemInfo.name}' created successfully at: ${problemDir}`);
    return true;
}

// Function to list all available problems
function listProblems() {
    console.log('📚 Arrays & Hashing Problems:');
    console.log('');
    
    arraysAndHashingProblems.forEach((problem, index) => {
        const exists = problemExists(problem.name);
        const status = exists ? '✅' : '❌';
        console.log(`${status} ${index + 1}. ${problem.title} (${problem.difficulty})`);
        console.log(`   Path: problems/01-arrays-and-hash-table/${problem.name}`);
        console.log(`   Description: ${problem.description}`);
        console.log('');
    });
}

// Function to show project information
function showProjectInfo() {
    console.log('🚀 NeetCode Algorithm Learning Project');
    console.log('=====================================');
    console.log('');
    console.log('📁 Project Structure:');
    console.log('├── CLAUDE.md                           # Project configuration');
    console.log('├── NeetCode学习计划.md                  # Learning roadmap');
    console.log('├── 算法英语术语总结.md                   # English terminology');
    console.log('├── 通用算法思想与解题技巧.md             # Algorithm thinking');
    console.log('├── 错题分析.md                         # Error analysis');
    console.log('├── package.json                        # Project configuration');
    console.log('├── tsconfig.json                      # TypeScript configuration');
    console.log('├── problems/                          # Problem solutions');
    console.log('│   └── 01-arrays-and-hash-table/      # Arrays & Hashing module');
    console.log('└── scripts/                           # Development scripts');
    console.log('');
    console.log('🔧 Available Commands:');
    console.log('├── npm run test-case <solution.ts>     # Run test cases');
    console.log('├── npm run commit-case <solution.ts>   # Run comprehensive tests');
    console.log('├── npm run dev                         # Show this help');
    console.log('├── npm run lint                        # Run linting');
    console.log('└── npm run type-check                 # Type checking');
    console.log('');
    console.log('📚 Current Problems: Arrays & Hashing (9 problems)');
}

// Main function
function main() {
    const args = process.argv.slice(2);
    
    if (args.length === 0) {
        showProjectInfo();
        return;
    }
    
    const command = args[0];
    
    switch (command) {
        case 'list':
            listProblems();
            break;
        case 'create':
            if (args.length < 2) {
                console.error('❌ Usage: npm run dev create <problem-name>');
                console.error('Available problems:');
                arraysAndHashingProblems.forEach(p => console.log(`  - ${p.name}`));
                return;
            }
            
            const problemName = args[1];
            const problemInfo = arraysAndHashingProblems.find(p => p.name === problemName);
            
            if (!problemInfo) {
                console.error(`❌ Problem '${problemName}' not found in the list.`);
                console.error('Available problems:');
                arraysAndHashingProblems.forEach(p => console.log(`  - ${p.name}`));
                return;
            }
            
            createProblem(problemInfo);
            break;
        case 'info':
            showProjectInfo();
            break;
        default:
            console.error(`❌ Unknown command: ${command}`);
            console.log('Available commands: list, create, info');
    }
}

// Run the script
if (require.main === module) {
    main();
}

export { createProblem, listProblems, showProjectInfo };