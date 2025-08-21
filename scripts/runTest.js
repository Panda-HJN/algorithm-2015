#!/usr/bin/env node

/**
 * Test script for running individual problem test cases
 * Usage: npm run test-case <problem-path>
 * Example: npm run test-case problems/01-arrays-and-hash-table/two-sum/solution.ts
 */

const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');

// Function to get the problem directory from solution file path
function getProblemDir(solutionPath) {
    return path.dirname(solutionPath);
}

// Function to load and run test cases
function runProblemTests(problemDir, solutionFile) {
    const testCasesFile = path.join(problemDir, '__tests__', 'test-helper.js');
    
    if (!fs.existsSync(testCasesFile)) {
        console.error(`❌ Test cases file not found: ${testCasesFile}`);
        return false;
    }

    // Run test cases directly without changing directory
    const absoluteTestCasesFile = path.resolve(testCasesFile);
    const command = `node "${absoluteTestCasesFile}"`;
    
    console.log(`🧪 Running tests for: ${solutionFile}`);
    console.log(`📁 Problem directory: ${problemDir}`);
    console.log(`📋 Test cases: ${testCasesFile}`);
    console.log('');
    
    exec(command, { cwd: problemDir }, (error, stdout, stderr) => {
        if (error) {
            console.error(`❌ Error running tests: ${error.message}`);
            if (stderr) {
                console.error(`Stderr: ${stderr}`);
            }
            return;
        }
        
        if (stderr) {
            console.error(`Stderr: ${stderr}`);
        }
        
        console.log(stdout);
    });
}

// Main function
function main() {
    const args = process.argv.slice(2);
    
    if (args.length < 1) {
        console.error('❌ Usage: npm run test-case <solution-file>');
        console.error('Example: npm run test-case problems/01-arrays-and-hash-table/two-sum/solution.ts');
        process.exit(1);
    }
    
    const solutionFile = args[0];
    const problemDir = getProblemDir(solutionFile);
    
    if (!fs.existsSync(solutionFile)) {
        console.error(`❌ Solution file not found: ${solutionFile}`);
        process.exit(1);
    }
    
    runProblemTests(problemDir, solutionFile);
}

// Run the script
if (require.main === module) {
    main();
}