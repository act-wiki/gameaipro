# [GameAIPro 简明中文索引](https://gameaipro.jsky.wiki/)

本站希望充当一个内容索引，帮助中文读者快速找到 GameAIPro 中自己感兴趣的文章。

目前已从 Jekyll 迁移至 **Astro 5** 纯静态站点架构，保留原有简洁的单栏表格排版与 `master` 分支 Git 历史，并预留二期动作游戏文章 Markdown 译文专栏（`src/content/translations/`）。

## 本地开发命令

```bash
# 安装依赖
npm install

# 校验 149 篇文章数据完整性与官方 URL 规范
npm run verify

# 启动本地开发服务器
npm run dev

# 构建静态站点（输出到 dist/）
npm run build

# 本地预览构建产物
npm run preview
```

## 部署到 GitHub Pages

1. 将代码推送到仓库的 `master` 分支。
2. 在 GitHub 仓库设置 **Settings → Pages → Source** 中选择 **GitHub Actions**。
3. `.github/workflows/deploy.yml` 会自动执行数据校验并发布 `dist/`（包含 `public/CNAME` 与 `public/.nojekyll`）。

## 二期：添加文章翻译

在 `src/content/translations/` 中新建 Markdown 文件（例如 `vol1-ch28-kung-fu-circle.md`）：

```markdown
---
articleId: 'vol1-ch28'
title: '超越“功夫圆圈”：灵活管理 NPC 攻击的系统'
translationType: 'full' # 'full'（完整翻译）或 'summary'（大意翻译）
summary: '介绍如何通过攻击令牌与动态槽位调度解决近战动作游戏中多敌人围攻体验问题。'
translator: 'jskyzero'
updatedAt: '2026-12-06'
draft: false
---

正文内容...
```

构建后会自动出现在 `/translations/` 译文专栏，并在主索引表格对应行末尾显示「译文」链接。
