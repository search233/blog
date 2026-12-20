---
title: 给这个博客投稿
description: 写一篇 Markdown 文章，通过邮件或 GitHub 投稿。
date: 2026-07-12
lastmod: 2026-12-19
author: yangz
slug: contribution-guide
aliases:
  - /p/frontmatter-maintenancs/
  - /p/format-standerds/
draft: false
toc: true
categories: [documentation]
tags: [Hugo, Markdown, Frontmatter, blog]
---

想分享一次排错经历、一个小项目，或者一道题的不同解法？把文章和配图打包发给我就行。有 GitHub 账号也可以直接提 Pull Request。

## 一篇文章，一个文件夹

假设你想写一篇二分查找的笔记。新建文件夹 `binary-search`，把中文正文存为 `index.zh.md`。如果有配图，就放在同一目录。有英文版时，再加一份 `index.en.md`。

```text
binary-search/
├── index.zh.md
└── interval.png
```

## 从一个例子开始

把下面的模板复制到 `index.zh.md`，换成自己的标题、署名、日期和正文。下面的 `slug` 对应文章地址 `/p/binary-search/`。

```markdown
---
title: 二分查找为什么会死循环
description: 用两个元素复现死循环，看看什么时候该把左边界加一。
author: 你的署名
date: 2026-07-12
slug: binary-search
draft: true
---

在数组 `[1, 3]` 里找 3。如果每次都把左边界移到中点，下一轮的搜索范围会变吗？

## 画出最后一步

![闭区间的两个端点与中点](interval.png)

在闭区间 `[0, 1]` 里，中点向下取整得到 0。写成 `left = mid`，
左边界还是 0，下一轮又会查同一个位置。

既然第 0 个元素比目标小，就可以排除它。改用 `left = mid + 1`，
区间缩到 `[1, 1]`，只剩目标值 3。
```

首页卡片显示 `description`，用一句话说清读完能解决什么问题。正文从二级标题 `##` 开始。没有配图就删掉图片那一行。公式、图表和其他可选字段见仓库里的 `docs/writing.md`。

## 预览和投稿

### 邮件

把文章文件夹打包发到 [pterocaryz@outlook.com](mailto:pterocaryz@outlook.com)，邮件主题用 `【博客投稿】文章标题`。

### GitHub

先 Fork [博客仓库](https://github.com/search233/blog)，克隆时带上 `--recurse-submodules`，把文章文件夹放进 `content/post/`。安装 Hugo Extended 0.157.0 或更高版本后，在仓库根目录运行下面的命令。

```bash
HUGO_MODULE_REPLACEMENTS='github.com/CaiJimmy/hugo-theme-stack/v3 -> hugo-theme-stack' hugo server -D
```

打开 `http://localhost:1313/`，检查首页摘要、图片和代码块。确认可以公开后，把 `draft` 改成 `false`，再提交 Pull Request。

## 署名与许可

欢迎原创文章。翻译或转载时，请在开头注明原作者并附上原文链接。投稿即表示同意按 [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/) 协议发布。
