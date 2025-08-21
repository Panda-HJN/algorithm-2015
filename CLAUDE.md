# CLAUDE.md
请保持和我使用中文交流, 在我要求你画流程图/关系图/时序图等图标时,请优先使用mermaid;
每个你输出的 mermaid 你都需要做好语法检查,确保可以被正确渲染;

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository Overview

This is a NeetCode algorithm learning repository. The project follows a structured learning path with four main stages, from basic data structures to advanced algorithms and system design.

## Core Learning Documents

1. **NeetCode学习计划.md** - Main learning roadmap with all topics organized by stages
2. **算法英语术语总结.md** - English terminology and vocabulary for algorithm problems
3. **通用算法思想与解题技巧.md** - Common algorithmic thinking and problem-solving techniques
4. **错题分析.md** - Error analysis and mistake tracking system

## Development Commands

Since this is a fresh repository, no specific build, test, or lint commands have been configured yet. Common commands that will likely be added as the project develops:

- `npm run build` - Build the project (if using Node.js)
- `npm run test` - Run tests
- `npm run lint` - Run linting
- `npm run dev` - Start development server

## Project Structure

```
neetcode/
├── CLAUDE.md                           # Project configuration and rules
├── NeetCode学习计划.md                  # Main learning roadmap
├── 算法英语术语总结.md                   # English terminology guide
├── 通用算法思想与解题技巧.md             # Algorithm thinking and techniques
├── 错题分析.md                         # Error analysis template
├── problems/                          # Individual problem solutions
│   ├── [module-name]/                 # Organized by learning modules
│   │   ├── [problem-name].py         # Solution code
│   │   ├── [problem-name].md          # Problem analysis and notes
│   │   └── test_cases/                # Test cases and edge cases
│   └── ...
└── logs/                              # Learning progress and logs
    ├── progress.md                     # Overall learning progress
    └── study_sessions/                 # Session-by-session records
```

## Configuration

- `.claude/settings.local.json` - Claude Code configuration with permissions for find and ls commands

## 题目初始化指南 (Problem Initialization Guide)

### 概述
当为项目添加新的算法题目时，必须遵循本指南以确保项目的一致性和可维护性。本指南专门为 Claude Code 和 AI 辅助编程设计。

### 题目初始化步骤

#### 1. 创建题目目录结构
```bash
# 进入 problems 目录
cd problems

# 创建分类目录（如果不存在）
mkdir -p [category]

# 创建题目目录
mkdir -p [category]/[problem-name]
cd [category]/[problem-name]
```

#### 2. 创建题目描述文件 (problem.md)
创建包含中英文双语描述的题目文件，格式如下：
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

#### 3. 创建 TypeScript 题解文件 (solution.ts)
```typescript
/**
 * [英文题目名称]
 * 
 * [中文题目描述]
 */

/**
 * 解决方案函数
 * @param [参数名] - [参数描述]
 * @returns [返回值描述]
 */
function functionName([参数]): [返回类型] {
    // 实现算法逻辑
    return result;
}

export default functionName;
```

#### 4. 创建测试辅助文件 (__tests__/test-helper.js)
```javascript
/**
 * [题目名称] Test Helper
 */

function getSolution() {
    try {
        const solutionModule = require('./solution.js');
        return solutionModule.default || solutionModule.[函数名];
    } catch (error) {
        console.error('Could not load solution:', error.message);
        return null;
    }
}

function getTestCases() {
    return [
        {
            name: "Example 1 - 基本测试用例",
            input: {
                // 根据函数参数构造输入
            },
            expected: // 期望结果
        }
        // ... 添加更多测试用例
    ];
}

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

module.exports = { getSolution, getTestCases, runTests };

if (require.main === module) {
    runTests();
}
```

#### 5. 编译 TypeScript 并测试
```bash
# 编译 TypeScript
npx tsc solution.ts --target es2020 --module commonjs --esModuleInterop --lib es2020 --outDir __tests__

# 运行测试
npm run test-case "problems/[category]/[problem-name]/solution.ts"
```

### 项目结构要求
每个题目必须遵循以下结构：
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

### 测试用例设计原则
1. **覆盖基本功能**: 典型的输入和期望输出
2. **边界条件测试**: 最小值、最大值、空值等
3. **错误处理测试**: 无效输入、异常情况
4. **题目特定测试**: 根据题目特点设计针对性测试

### 常见问题解决方案
- **TypeScript 编译失败**: 使用 `--outDir` 替代 `--outFile`
- **测试找不到 solution.js**: 确保已编译 TypeScript
- **测试用例不完整**: 参考现有题目的测试用例设计

### 最佳实践
1. 命名规范统一（目录名小写，函数名驼峰）
2. 测试用例要有清晰的名称和描述
3. TypeScript 代码要使用明确的类型定义
4. 保持简洁清晰的代码结构

### 参考文档
详细初始化指南请参考：`INITIALIZATION_GUIDE.md`

---

**注意**: 本指南专门为 Claude Code 和 AI 辅助编程设计，旨在确保项目的一致性和可维护性。请严格按照指南进行操作。

## 错题分析规则 (Error Analysis Rules)

### 基本原则
每次进行算法题目测试时，必须遵循错题分析流程，确保持续学习和文档改进。

### 执行流程

#### 1. 题目测试阶段
- 在本地运行题目测试用例
- 记录测试结果（通过/失败）
- 如果失败，记录具体的错误信息

#### 2. 错题记录要求
每次遇到错误，必须在 `错题分析.md` 中记录以下信息：

**必填字段：**
- 题目名称和所属模块
- 错误类型分类
- 详细的错误描述
- 错误代码片段
- 失败的测试用例
- 错误原因分析

**可选但推荐：**
- 相关知识点漏洞
- 边界情况分析
- 解决方案对比
- 经验总结

#### 3. 文档检查与更新规则
每次测试后，必须检查以下三个文档是否需要更新：

**检查清单：**
- [ ] `算法英语术语总结.md` - 是否需要添加新的英语术语或表达？
- [ ] `通用算法思想与解题技巧.md` - 是否需要补充新的解题技巧或陷阱？
- [ ] `NeetCode学习计划.md` - 是否需要调整学习进度或补充新的题目？

**更新触发条件：**
- 遇到新的英语术语或表达方式 → 更新英语术语文档
- 发现新的解题模式或陷阱 → 更新算法思想文档
- 题目分类有疑问或需要优化 → 更新学习计划文档
- 边界条件处理有新发现 → 更新相关文档
- 性能优化有新思路 → 更新算法技巧文档

#### 4. 分析深度要求
- **表层分析**：代码逻辑错误、语法错误
- **深层分析**：算法思想理解、数据结构选择、复杂度分析
- **预防措施**：如何避免类似错误、改进编码习惯

#### 5. 持续改进机制
- 每周回顾错题记录
- 每月统计错误类型分布
- 每季度评估学习进度
- 根据错题模式调整学习重点

### 示例场景

**场景1：遇到边界条件错误**
```
行动步骤：
1. 在错题分析.md中记录该错误
2. 检查算法思想文档中边界条件处理部分
3. 补充边界条件检查清单
4. 更新学习计划中的相关题目分类
```

**场景2：遇到新的英语术语**
```
行动步骤：
1. 在错题分析.md中记录相关术语
2. 更新算法英语术语总结文档
3. 在解题技巧中添加相关的英语表达模板
```

### 质量标准
- **完整性**：每个错误都必须有详细记录
- **准确性**：分析必须客观准确
- **实用性**：总结的经验必须能指导后续学习
- **时效性**：及时记录和分析，避免遗忘

### 注意事项
- 不要为了记录而记录，重点是从错误中学习
- 分析要深入，避免表面化
- 定期回顾错题，形成知识体系
- 将错题经验应用到后续学习中