# Zeven · culture-archive

当前版本通过 Supabase 获取正文和配图。GitHub Pages 只发布页面外壳，阅读需要 JavaScript。新文章默认仅站主可见。请按[文章可见性指南](docs/visibility.md)导入、授权和验收，不要把文章或凭证写进仓库。

原有 7 个公开网址继续有效。新文章使用 `/culture-archive/read/?id=<slug>`。下文关于 Markdown 文件、构建时生成文章内容和禁用 JavaScript 的说明仅适用于旧版静态模式。

记录文化体验，以及由此产生的思考。

**Reviews** 收录书影音游评论和由作品衍生的反思，**Short posts** 收录独立的短反思。

## 技术栈

- Astro 7.4.13，构建时生成静态 HTML，供 GitHub Pages 托管。
- TypeScript 6.0.3，使用 Astro 的严格类型配置。`@astrojs/check` 也会检查 `.astro` 文件。
- Astro Content Collections 读取 Markdown + YAML Frontmatter，将正文和页面元数据放在同一份源文件中。
- npm，使用 `package-lock.json` 锁定依赖，便于复现构建。

Astro 要求 Node.js `>=22.23.4` 和 npm `>=9.6.5`。GitHub Actions 使用 Node.js 24，建议本地使用同一主版本。

## 目录结构

```text
.
├── src/
│   ├── components/       # 文章列表、主题开关及阅读导航
│   ├── content/
│   │   ├── reviews/       # 作品评论及衍生反思
│   │   └── short-posts/   # 独立短反思
│   ├── content.config.ts  # 内容集合及 Frontmatter 校验
│   ├── data/             # 文章 slug 校验与首页链接
│   ├── layouts/          # 站点外壳和 Markdown 文章布局
│   ├── pages/            # 首页与 articles/[slug].astro 静态文章路由
│   └── styles/           # 主题配色、控件及文章排版
├── .github/workflows/
│   └── deploy.yml        # PR 构建验证与 GitHub Pages 部署
├── public/              # 站点图标等静态资源
├── docs/                # 设计规范与 Markdown 发布指南
├── AGENTS.md            # 开发与交付协作约定
├── astro.config.mjs      # 静态构建、站点域名与子路径
├── tsconfig.json         # TypeScript 配置
├── package.json          # 项目依赖与 npm 命令
├── package-lock.json     # npm 依赖锁定文件
├── .gitignore            # 忽略本地依赖、构建输出和环境变量文件
└── README.md
```

`npm run build` 将静态站点写入 `dist/`，首页产物为 `dist/index.html`。

## 本地运行

```sh
npm ci
npm run dev
```

开发服务器默认地址为 [http://localhost:4321/culture-archive/](http://localhost:4321/culture-archive/)。

```sh
npm run check
npm run build
npm run preview
```

`check` 运行类型检查，`build` 生成生产产物，`preview` 在相同的默认地址预览构建结果。先停止开发服务器，或为预览指定其他端口，例如 `npm run preview -- --port 4322`。

## 设计与维护

- 首页采用最大正文宽度为 `42rem` 的居中单栏，Georgia 标题使用自然字距，中文正文和控件使用系统无衬线字体。完整的设计规范和参考测量见 [docs/design.md](docs/design.md)。
- 配色、焦点和文章标题、段落、列表、引用、图片等样式集中在 `src/styles/global.css`。文章通过 `MarkdownLayout.astro` 与首页共用主题和阅读宽度。
- 首页和文章页共用 `ThemeSwitch.astro` 双状态开关。首次访问跟随系统，手动切换后的浅色或深色选择保存在 `localStorage`，页面头部脚本在渲染前恢复偏好。未启用 JavaScript 时，CSS 仍然跟随系统。
- 文章路由用 Astro 内容集合的 `render()` 生成正文，将 H2/H3 和锚点交给阅读导航。标题来自 Frontmatter，正文从 H2 开始。
- `ArticleList.astro` 在构建时按 `publishedAt` 降序输出标题链接。启用 JavaScript 后，各分区独立分页，默认每页 5 篇，可选 5、10、20、30、50、100 篇。改变篇数只重置本分区到第一页。空分区隐藏控件，单页隐藏翻页按钮，未启用 JavaScript 时可阅读各分区的完整列表。
- `src/content.config.ts` 校验 Frontmatter，`src/data/articles.ts` 校验全站 slug、使用子路径生成首页链接。日期保留为 `YYYY-MM-DD` 字符串，按日期降序、同日按 slug 升序。文章生成到 `/culture-archive/articles/{slug}/`。
- 两个内容集合可以为空。新增或维护文章时使用 [Markdown 发布指南](docs/publishing.md) 中的模板和流程。测试内容放在仓库外的隔离副本中。

## AI 协作与合并

Zeven 是纯静态公开阅读网站。用户确定需求、授权范围、内容公开及重大决策。Codex 实现、测试、提交开发分支并创建或更新 PR。Web ChatGPT 通过 GitHub 插件管理文章并独立审查开发 PR。GitHub 保存文件及版本，GitHub Actions 自动构建和部署。

已明确授权的常规功能、修复、重构、文档维护和文章发布，在最新提交通过审查、必要测试和 CI，且范围合规、无冲突并符合仓库保护规则后，可由 ChatGPT 通过 PR 合并，无需用户重复确认。重大视觉变更、架构调整、权限变更、额外费用、文章删除和内容公开须有用户明确授权。合并条件和交付要求见 [AGENTS.md](AGENTS.md)。

## GitHub Pages

发布后的站点地址为 [https://zeven-fse.github.io/culture-archive/](https://zeven-fse.github.io/culture-archive/)。Astro 的 `site` 配置为 `https://zeven-fse.github.io`，`base` 配置为 `/culture-archive`，开发和生产预览均使用该子路径。

### 启用与触发

首次上线前，由仓库管理员在 **Settings → Pages → Build and deployment → Source** 选择 **GitHub Actions**。

| 触发方式 | 检查与构建 | 发布到 GitHub Pages |
| --- | --- | --- |
| 以 `main` 为目标的 Pull Request | 执行 | 跳过 |
| 推送到 `main`（包括合并 PR） | 执行 | 构建成功后发布 |
| 在 **Actions → Deploy to GitHub Pages → Run workflow** 手动运行 | 执行 | 仅选择 `main` 时发布 |

手动运行入口在工作流进入默认分支后可用。每次运行依次执行 `npm ci`、`npm run check` 和 `npm run build`。所有步骤成功且满足发布条件时，工作流通过 GitHub 官方 Actions 上传 `dist/`，再由部署作业发布到 `github-pages` 环境。构建作业只有 `contents: read`，部署作业使用 `pages: write` 和 `id-token: write`，由 GitHub 提供令牌，无需配置仓库密钥。

生产运行共用一个并发组。正在运行的发布流程会完成，新的生产运行可以替换尚在等待的生产运行。每个 PR 的验证独立排队，新提交会取消同一个 PR 尚在运行的旧验证。

### 验证与故障排查

1. 本地依次运行 `npm ci`、`npm run check`、`npm run build`。确认生成 `dist/index.html`，再执行 `npm run preview` 并打开 `/culture-archive/`。
2. 合并前，在 PR 的 **Checks** 确认 `Check and build` 成功，上传产物和部署步骤均跳过。
3. 合并后，在 **Actions** 打开对应 `main` 提交的运行，确认构建、产物上传和 `Deploy to GitHub Pages` 作业均成功。打开部署作业给出的 URL，确认首页返回 HTTP 200、中文内容正常显示，页面样式及静态资源在 `/culture-archive/` 下可以加载。随后可从 `main` 手动运行一次，验证手动发布入口。

- 安装失败时，检查日志中的 Node.js 和 npm 版本，并确认 `package.json` 与 `package-lock.json` 一致。类型检查或构建失败时，查看对应步骤日志，并在本地运行同一命令复现。
- 部署报错时，确认 Pages 发布来源已选 **GitHub Actions**，并在 **Settings → Environments → github-pages** 检查环境规则是否允许 `main` 发布，以及是否需要审批。
- 首页或静态资源返回 404 时，确认最新部署已成功、访问地址包含 `/culture-archive/`，并检查构建产物与资源路径。

后续在 Astro 模板里拼接站内路径或引用 `public/` 静态文件时，从 `import.meta.env.BASE_URL` 生成 URL。导入 `src/` 内的资源可让 Astro 处理构建后的资源路径。Markdown 里的站内链接可以使用相对于当前页面的路径。

## 开发进度

MVP 0.1 建立项目骨架，MVP 0.2 增加 GitHub Pages 自动部署，MVP 0.3 完成 Zeven 首页和独立分页。MVP 0.3.1 校准标题字距，加入双状态主题开关、滚动导航和全屏目录。MVP 0.4 接入 Markdown 内容集合、静态文章路由和发布指南。
