#!/usr/bin/env node

/**
 * Development script for the NeetCode learning project
 * This script provides useful development utilities and information
 */

const fs = require('fs');
const path = require('path');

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
function problemExists(problemName) {
    const problemPath = path.join(__dirname, `../problems/01-arrays-and-hash-table/${problemName}`);
    return fs.existsSync(problemPath);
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
        case 'info':
            showProjectInfo();
            break;
        default:
            console.error(`❌ Unknown command: ${command}`);
            console.log('Available commands: list, info');
    }
}

// Run the script
if (require.main === module) {
    main();
}

module.exports = { showProjectInfo, listProblems };