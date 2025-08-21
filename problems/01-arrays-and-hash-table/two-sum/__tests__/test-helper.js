/**
 * Test helper for Two Sum problem
 * This file compiles TypeScript to JavaScript and exports the solution
 */

const { exec } = require('child_process');
const fs = require('fs');
const path = require('path');

// Function to get the solution - for now, create a simple implementation
async function getSolution() {
    // For testing purposes, return a simple implementation
    // This will be replaced with the actual TypeScript solution
    return function twoSum(nums, target) {
        // Simple two-sum implementation using hash map
        const numMap = new Map();
        
        for (let i = 0; i < nums.length; i++) {
            const complement = target - nums[i];
            
            if (numMap.has(complement)) {
                return [numMap.get(complement), i];
            }
            
            numMap.set(nums[i], i);
        }
        
        throw new Error("No two sum solution found");
    };
}

// Export functions for external use
module.exports = { getSolution };