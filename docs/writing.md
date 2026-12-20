# 博客排版速查

[投稿指南](../content/post/Content%20Contribution%20Guide/index.zh.md)里有一份可以直接复制的模板。以下选项按需添加。

## 文章头部

| 字段 | 示例 | 用途 |
| --- | --- | --- |
| `description` | `用两个元素复现死循环。` | 首页文章卡片的简介 |
| `slug` | `binary-search` | 中文文章路径为 `/p/binary-search/` |
| `aliases` | `["/p/old-slug/"]` | 改地址时保留旧链接，旧地址不能同时有另一篇文章 |
| `lastmod` | `2026-12-19` | 标记内容更新日期，保留原始 `date` |
| `draft` | `true` | 只在带 `-D` 的预览中显示，默认构建跳过草稿 |
| `image` | `cover.webp` | 使用文章目录中的封面图 |
| `categories` | `[documentation]` | 在对应分类下收录文章 |
| `tags` | `[Hugo, Markdown]` | 按关键词检索相关文章 |
| `toc` | `false` | 隐藏本篇的目录 |
| `math` | `true` | 为本篇启用 KaTeX |

站点目前关闭了评论。单篇设置 `comments: true` 不会开启评论区。

## 正文

正文标题从 `##` 开始。代码块标注语言，行内命令用反引号，重点文字写成 `**加粗**`。

- **图片**放在文章目录，用 `![搜索区间](interval.webp)` 引用。多张图片放在同一段落里可以组成相册。
- **站内引用**用 Hugo 的 `ref`，例如 `[归档]({{< ref "page/archives" >}})`。
- **公式**开启 `math: true` 后，行内写 `$x^2$`，独立公式用 `$$` 包围。
- **图表**用 `mermaid` 代码块。完整示例见 [Mermaid 草稿](../content/post/mermaid-diagrams/index.en.md)。
- **提示框**可以把下面的 `TIP` 换成 `NOTE`、`IMPORTANT`、`WARNING` 或 `CAUTION`。

```markdown
> [!TIP]
> 用两个元素的数组检查循环能否结束。
```

## 引用和视频

```markdown
{{< quote author="作者" source="出处" url="https://example.com" >}}
引用原文
{{< /quote >}}

{{< bilibili "BV1634y1t7xR" >}}
{{< youtube "ZJthWmvUzzc" >}}
```

其他用法见[短代码草稿](../content/post/shortcodes/index.zh.md)。搜索、归档和友链的配置分别在 [content/page](../content/page) 下的 `search`、`archives` 和 `links` 目录里。
