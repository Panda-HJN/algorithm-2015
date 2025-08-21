/**
 * Test helper for Encode and Decode Strings problem
 * This file compiles TypeScript to JavaScript and exports the solution
 */

const { exec } = require('child_process');
const fs = require('fs');
const path = require('path');

// Function to compile TypeScript to JavaScript
function compileTypeScript() {
    const solutionTsPath = path.join(__dirname, '../solution.ts');
    const solutionJsPath = path.join(__dirname, '../solution.js');
    
    if (!fs.existsSync(solutionTsPath)) {
        throw new Error(`Solution file not found: ${solutionTsPath}`);
    }
    
    // Compile TypeScript to JavaScript
    const command = `npx tsc "${solutionTsPath}" --outFile "${solutionJsPath}" --target es2020 --module commonjs --esModuleInterop --lib es2020`;
    
    return new Promise((resolve, reject) => {
        exec(command, (error, stdout, stderr) => {
            if (error) {
                reject(new Error(`TypeScript compilation failed: ${stderr}`));
                return;
            }
            resolve();
        });
    });
}

// Function to get the compiled solution
async function getSolution() {
    const solutionJsPath = path.join(__dirname, '../solution.js');
    
    if (!fs.existsSync(solutionJsPath)) {
        await compileTypeScript();
    }
    
    return require(solutionJsPath);
}

// Export functions for external use
module.exports = { compileTypeScript, getSolution };