# NeetCode Algorithm Learning Project

一个基于TypeScript的算法学习项目，遵循NeetCode的学习路线图进行系统化练习。

## 项目结构

```
neetcode/
├── CLAUDE.md                           # 项目配置和错题分析规则
├── NeetCode学习计划.md                  # 学习路线图
├── 算法英语术语总结.md                   # 英语术语参考
├── 通用算法思想与解题技巧.md             # 解题思路指南
├── 错题分析.md                         # 错题记录模板
├── package.json                        # 项目配置
├── tsconfig.json                      # TypeScript配置
├── problems/                          # 题库
│   └── 01-arrays-and-hash-table/      # 数组与哈希表模块
│       ├── two-sum/                   # 两数之和
│       ├── contains-duplicate/         # 存在重复元素
│       ├── valid-anagram/              # 有效的字母异位词
│       ├── group-anagrams/             # 字母异位词分组
│       ├── top-k-frequent-elements/    # 前K个高频元素
│       ├── product-of-array-except-self/ # 除自身以外数组的乘积
│       ├── valid-sudoku/               # 有效的数独
│       ├── encode-and-decode-strings/ # 字符串编码解码
│       └── longest-consecutive-sequence/ # 最长连续序列
└── scripts/                           # 开发脚本
    ├── runTest.js                     # 测试运行脚本
    ├── runCommitTest.js               # 提交测试脚本
    ├── dev.ts                        # 开发工具脚本
    └── generateProblems.ts            # 题目生成脚本
```

## 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 查看项目信息

```bash
npm run dev
```

### 3. 开始解题

以两数之和为例：

```bash
# 运行单个题目的测试用例
npm run test-case problems/01-arrays-and-hash-table/two-sum/solution.ts

# 运行全面测试用例（提交测试）
npm run commit-case problems/01-arrays-and-hash-table/two-sum/solution.ts
```

## 使用方法

### 解题流程

1. **选择题目**：查看 `problems/01-arrays-and-hash-table/` 下的题目
2. **阅读题目**：每个题目文件夹中有 `problem.md` 文件（中英文对照）
3. **开始解题**：修改 `solution.ts` 文件中的实现
4. **本地测试**：运行 `npm run test-case` 进行调试测试
5. **全面测试**：运行 `npm run commit-case` 进行最终验证

### 命令说明

- `npm run test-case <solution.ts>` - 运行单个题目的调试测试用例
- `npm run commit-case <solution.ts>` - 运行单个题目的全面测试用例
- `npm run dev` - 显示项目信息和可用命令
- `npm run lint` - 运行代码检查
- `npm run type-check` - 运行类型检查

### 文件说明

每个题目文件夹包含：

- **problem.md** - 题目描述（中英文对照）
- **solution.ts** - 解答文件（初始状态为模板）
- **test-cases.ts** - 调试用例（可自行修改）
- **commit-cases.ts** - 提交测试用例（完整测试）

## 错题分析规则

根据项目配置，每次测试后需要遵循错题分析流程：

1. **记录错误**：在 `错题分析.md` 中记录详细错误信息
2. **检查文档**：检查是否需要更新三个核心文档
3. **持续改进**：根据错误情况调整学习重点

## 学习进度

当前进度：**数组与哈希表** (9个题目)

### 已完成的题目

- [x] two-sum - 两数之和
- [x] contains-duplicate - 存在重复元素
- [x] valid-anagram - 有效的字母异位词
- [x] group-anagrams - 字母异位词分组
- [x] top-k-frequent-elements - 前K个高频元素
- [x] product-of-array-except-self - 除自身以外数组的乘积
- [x] valid-sudoku - 有效的数独
- [x] encode-and-decode-strings - 字符串编码解码
- [x] longest-consecutive-sequence - 最长连续序列

## 下一步计划

- [ ] 完成 "双指针" 模块的所有题目
- [ ] 完善 TypeScript 配置和脚本功能
- [ ] 添加自动化测试和CI/CD
- [ ] 建立个人错题库和复习系统

## 贡献指南

1. 遵循错题分析规则
2. 保持代码风格一致
3. 及时更新学习文档
4. 添加详细的注释和说明

## 许可证

MIT License