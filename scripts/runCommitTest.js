#!/usr/bin/env node

/**
 * Commit test script for running comprehensive test cases
 * Usage: npm run commit-case <problem-path>
 * Example: npm run commit-case problems/01-arrays-and-hash-table/two-sum/solution.ts
 */

const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');

// Function to get the problem directory from solution file path
function getProblemDir(solutionPath) {
    return path.dirname(solutionPath);
}

// Function to load and run commit test cases
function runCommitTests(problemDir, solutionFile) {
    const commitCasesFile = path.join(problemDir, '__tests__', 'commit-cases.js');
    
    if (!fs.existsSync(commitCasesFile)) {
        console.error(`❌ Commit test cases file not found: ${commitCasesFile}`);
        return false;
    }

    // Run commit tests directly without changing directory
    const absoluteCommitCasesFile = path.resolve(commitCasesFile);
    const command = `node "${absoluteCommitCasesFile}"`;
    
    console.log(`🔍 Running commit tests for: ${solutionFile}`);
    console.log(`📁 Problem directory: ${problemDir}`);
    console.log(`📋 Commit test cases: ${commitCasesFile}`);
    console.log('');
    
    exec(command, { cwd: problemDir }, (error, stdout, stderr) => {
        if (error) {
            console.error(`❌ Error running commit tests: ${error.message}`);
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

// Function to generate failure report
function generateFailureReport(problemDir, failedTests) {
    const reportFile = path.join(problemDir, '__tests__', 'failure-report.md');
    const timestamp = new Date().toISOString();
    
    const reportContent = `# Failure Report - ${timestamp}

## Failed Tests Summary

${failedTests.map((test, index) => `
### ${index + 1}. ${test.description}

**Input:**
- nums = [${test.input.nums.join(', ')}]
- target = ${test.input.target}

**Expected:** [${test.expected}]
**Status:** Failed

`).join('\n')}

---
*Generated automatically by the commit test script*
`;

    fs.writeFileSync(reportFile, reportContent);
    console.log(`📄 Failure report generated: ${reportFile}`);
}

// Main function
function main() {
    const args = process.argv.slice(2);
    
    if (args.length < 1) {
        console.error('❌ Usage: npm run commit-case <solution-file>');
        console.error('Example: npm run commit-case problems/01-arrays-and-hash-table/two-sum/solution.ts');
        process.exit(1);
    }
    
    const solutionFile = args[0];
    const problemDir = getProblemDir(solutionFile);
    
    if (!fs.existsSync(solutionFile)) {
        console.error(`❌ Solution file not found: ${solutionFile}`);
        process.exit(1);
    }
    
    runCommitTests(problemDir, solutionFile);
}

// Run the script
if (require.main === module) {
    main();
}