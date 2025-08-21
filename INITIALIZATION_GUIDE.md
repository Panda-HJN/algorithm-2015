# NeetCode 算法学习项目 - 题目初始化指南

## 📖 概述

本文档详细说明了如何为 NeetCode 算法学习项目初始化一个新的算法题目。本指南专门设计给 AI 或其他使用 Claude Code 运行本项目的设备，以确保算法学习和测试的一致性。

## 🎯 适用范围

- Claude Code 用户
- AI 辅助编程
- 算法学习和练习
- 自动化项目初始化

## 📁 项目结构

每个题目应该遵循以下标准结构：

```
problems/[category]/[problem-name]/
├── problem.md                    # 题目描述文件
├── solution.ts                   # TypeScript 题解文件
├── __tests__/                    # 测试目录
│   ├── test-helper.js           # 测试辅助文件（必须）
│   ├── solution.js              # 编译后的 JavaScript 文件
│   └── test-cases.js            # 可选：额外测试用例
└── commit-cases.ts              # 可选：commit 测试用例
```

## 🚀 初始化步骤

### 步骤 1：创建题目目录

```bash
# 进入 problems 目录
cd problems

# 创建分类目录（如果不存在）
mkdir -p [category]

# 创建题目目录
mkdir -p [category]/[problem-name]
cd [category]/[problem-name]
```

### 步骤 2：创建题目描述文件 (problem.md)

```bash
touch problem.md
```

文件内容模板：
```markdown
# [英文题目名称]

## 中文描述

[详细的中文题目描述]

## 英文描述

[原始的英文题目描述]

## 题目链接

[LeetCode 或其他平台的题目链接]

## 示例

### 示例 1
**输入：** [输入数据]
**输出：** [期望输出]
**解释：** [解释说明]

### 示例 2
**输入：** [输入数据]
**输出：** [期望输出]
**解释：** [解释说明]

## 约束条件

[题目约束条件]

## 提示

[解题提示]
```

### 步骤 3：创建 TypeScript 题解文件 (solution.ts)

```bash
touch solution.ts
```

文件内容模板：
```typescript
/**
 * [英文题目名称]
 * 
 * [中文题目描述]
 */

/**
 * 解决方案函数
 * 
 * @param [参数名] - [参数描述]
 * @returns [返回值描述]
 */
function functionName([参数]): [返回类型] {
    // TODO: 在这里实现你的算法
    // 当前只是一个模板实现
    
    // 1. 验证输入参数
    if (!Array.isArray([参数])) {
        throw new Error('输入必须是数组');
    }
    
    // 2. 实现核心算法逻辑
    // ...
    
    // 3. 返回结果
    return result;
}

// 导出函数
export default functionName;
```

### 步骤 4：创建测试辅助文件 (__tests__/test-helper.js)

```bash
mkdir -p __tests__
touch __tests__/test-helper.js
```

文件内容模板：
```javascript
/**
 * [题目名称] Test Helper
 * 
 * This file provides helper functions for testing the [函数名] solution.
 */

/**
 * Get the solution function to test
 * @returns {function} The solution function
 */
function getSolution() {
    try {
        // Try to import from solution.js first
        const solutionModule = require('./solution.js');
        return solutionModule.default || solutionModule.[函数名];
    } catch (error) {
        console.error('Could not load solution:', error.message);
        return null;
    }
}

/**
 * Test cases for [函数名]
 * @returns {Array} Array of test cases
 */
function getTestCases() {
    return [
        {
            name: "Example 1 - 基本测试用例",
            input: {
                // 根据函数参数构造输入
            },
            expected: // 期望结果
        },
        {
            name: "Example 2 - 边界情况",
            input: {
                // 边界情况输入
            },
            expected: // 期望结果
        },
        {
            name: "Example 3 - 错误处理",
            input: {
                // 错误情况输入
            },
            expected: // 期望结果
        }
        // ... 根据题目特点添加更多测试用例
    ];
}

/**
 * Run all tests
 */
function runTests() {
    const solution = getSolution();
    if (!solution) {
        console.error('No solution found. Please implement the solution.');
        return false;
    }

    const testCases = getTestCases();
    let passed = 0;
    let failed = 0;

    console.log(`🧪 Running [题目名称] Tests...\n`);

    for (const testCase of testCases) {
        try {
            const result = solution(testCase.input);
            
            if (result === testCase.expected) {
                console.log(`✅ ${testCase.name}`);
                passed++;
            } else {
                console.log(`❌ ${testCase.name}`);
                console.log(`   Input: ${JSON.stringify(testCase.input)}`);
                console.log(`   Expected: ${testCase.expected}`);
                console.log(`   Received: ${result}`);
                failed++;
            }
        } catch (error) {
            console.log(`❌ ${testCase.name} - Error: ${error.message}`);
            failed++;
        }
    }

    console.log(`\nTest Results: ${passed} passed, ${failed} failed`);
    return failed === 0;
}

// Export functions for external use
module.exports = {
    getSolution,
    getTestCases,
    runTests
};

// Run tests if this file is executed directly
if (require.main === module) {
    runTests();
}
```

### 步骤 5：编译 TypeScript 文件

```bash
# 手动编译
npx tsc solution.ts --target es2020 --module commonjs --esModuleInterop --lib es2020 --outDir __tests__

# 或者直接运行测试（会自动编译）
npm run test-case "problems/[category]/[problem-name]/solution.ts"
```

### 步骤 6：测试题目

```bash
# 运行基本测试
npm run test-case "problems/[category]/[problem-name]/solution.ts"

# 如果有 commit-case 测试
npm run commit-case "problems/[category]/[problem-name]/solution.ts"
```

## 📝 测试用例设计指南

### 基本测试用例
- **正常情况**: 典型的输入和期望输出
- **边界情况**: 最小值、最大值、空值等
- **错误情况**: 无效输入、异常情况

### 不同类型题目的测试用例建议

#### 数组类题目
```javascript
{
    name: "Example 1 - 基本数组",
    input: {
        nums: [1, 2, 3, 4, 5]
    },
    expected: [结果]
},
{
    name: "Example 2 - 空数组",
    input: {
        nums: []
    },
    expected: [结果]
},
{
    name: "Example 3 - 单元素数组",
    input: {
        nums: [42]
    },
    expected: [结果]
}
```

#### 字符串类题目
```javascript
{
    name: "Example 1 - 基本字符串",
    input: {
        s: "hello",
        t: "world"
    },
    expected: [结果]
},
{
    name: "Example 2 - 空字符串",
    input: {
        s: "",
        t: ""
    },
    expected: [结果]
},
{
    name: "Example 3 - 大小写敏感",
    input: {
        s: "Hello",
        t: "hello"
    },
    expected: [结果]
}
```

#### 二维数组类题目（如数独）
```javascript
{
    name: "Example 1 - 有效二维数组",
    input: {
        board: [
            ["5","3",".",".","7",".",".",".","."],
            ["6",".",".","1","9","5",".",".","."],
            // ...
        ]
    },
    expected: true
}
```

## 🔧 常见问题和解决方案

### 问题 1：TypeScript 编译失败
```bash
# 错误信息：Only 'amd' and 'system' modules are supported alongside --outFile
```

**解决方案**：使用 `--outDir` 替代 `--outFile`
```bash
npx tsc solution.ts --target es2020 --module commonjs --esModuleInterop --lib es2020 --outDir __tests__
```

### 问题 2：测试找不到 solution.js 文件
**解决方案**：确保已经编译了 TypeScript
```bash
npx tsc solution.ts --target es2020 --module commonjs --esModuleInterop --lib es2020 --outDir __tests__
```

### 问题 3：测试用例设计不完整
**解决方案**：参考现有题目的测试用例设计，确保覆盖：
- 基本功能
- 边界条件
- 错误处理
- 特殊情况

### 问题 4：函数参数不匹配
**解决方案**：检查 test-helper.js 中的输入参数与 solution.ts 中的函数签名是否一致

## 🎨 最佳实践

### 1. 命名规范
- 目录名使用小写字母和连字符
- 函数名使用驼峰命名法
- 文件名使用 kebab-case

### 2. 测试用例设计
- 每个测试用例都要有清晰的名称
- 覆盖正常、边界、错误情况
- 输入和输出要明确

### 3. TypeScript 最佳实践
- 使用明确的类型定义
- 添加参数验证
- 处理边界情况

### 4. 代码结构
- 保持简洁清晰的代码结构
- 添加适当的注释
- 遵循项目的编码规范

## 📋 检查清单

在完成题目初始化后，请检查以下项目：

- [ ] 创建了题目目录结构
- [ ] 添加了中英文双语描述的 problem.md
- [ ] 实现了 TypeScript solution.ts 文件
- [ ] 创建了 __tests__/test-helper.js 文件
- [ ] 编译了 TypeScript 到 JavaScript
- [ ] 测试用例覆盖了各种情况
- [ ] 运行了测试并确保通过
- [ ] 添加了适当的注释和文档

## 🔄 自动化脚本

为了简化初始化过程，可以创建以下脚本：

```bash
#!/bin/bash
# init-problem.sh - 初始化新题目的脚本

CATEGORY=$1
PROBLEM_NAME=$2
PROBLEM_PATH="problems/$CATEGORY/$PROBLEM_NAME"

if [ -z "$CATEGORY" ] || [ -z "$PROBLEM_NAME" ]; then
    echo "Usage: ./init-problem.sh <category> <problem-name>"
    exit 1
fi

# 创建目录结构
mkdir -p "$PROBLEM_PATH/__tests__"

# 创建模板文件
# ... (这里可以添加创建模板文件的逻辑)

echo "题目目录已创建: $PROBLEM_PATH"
echo "请根据需要修改模板文件"
```

## 📞 获取帮助

如果在初始化过程中遇到问题：

1. 查看现有题目的实现
2. 参考本文档的常见问题部分
3. 检查项目的 .gitignore 和 package.json 配置
4. 确保所有依赖都已正确安装

---

**注意**: 本文档专门为 Claude Code 和 AI 辅助编程设计，旨在确保项目的一致性和可维护性。请严格按照指南进行操作。