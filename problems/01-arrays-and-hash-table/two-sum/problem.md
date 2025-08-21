# Two Sum

## 问题描述

Given an array of integers `nums` and an integer `target`, return indices of the two numbers such that they add up to `target`.

You may assume that each input would have exactly one solution, and you may not use the same element twice.

You can return the answer in any order.

## English Description

Given an array of integers `nums` and an integer `target`, return indices of the two numbers such that they add up to `target`.

You may assume that each input would have exactly one solution, and you may not use the same element twice.

You can return the answer in any order.

## 示例

### 示例 1
**输入**: nums = [2,7,11,15], target = 9  
**输出**: [0,1]  
**解释**: Because nums[0] + nums[1] == 9, we return [0, 1].

### 示例 2
**输入**: nums = [3,2,4], target = 6  
**输出**: [1,2]  
**解释**: Because nums[1] + nums[2] == 6, we return [1, 2].

### 示例 3
**输入**: nums = [3,3], target = 6  
**输出**: [0,1]  
**解释**: Because nums[0] + nums[1] == 6, we return [0, 1].

## 约束条件

- `2 <= nums.length <= 10⁴`
- `-10⁹ <= nums[i] <= 10⁹`
- `-10⁹ <= target <= 10⁹`
- **Only one valid answer exists.**

## 提示

- Would a more than brute-force approach work?
- What about using a hash map to store previously seen numbers?

## 相关知识点

- 数组操作
- 哈希表应用
- 双指针基础