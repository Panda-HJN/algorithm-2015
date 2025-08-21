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