# culture-archive
A personal archive of cultural reflections.

「个人文化档案」用来收录已完成的书评、影评、音乐与播客感悟、游戏评论和跨领域反思。

## 技术栈

- Astro 7.4.13，构建时生成静态 HTML，供 GitHub Pages 托管。
- TypeScript 6.0.3，使用 Astro 的严格类型配置。`@astrojs/check` 也会检查 `.astro` 文件。
- Markdown + YAML Frontmatter，将正文和页面元数据放在同一份源文件中。
- npm，使用 `package-lock.json` 锁定依赖，便于复现构建。

Astro 要求 Node.js `>=22.23.4` 和 npm `>=9.6.5`。GitHub Actions 使用 Node.js 24，建议本地使用同一主版本。

## 目录结构

```text
.
├── src/
│   ├── layouts/          # 公用页面结构、元数据和基础样式
│   └── pages/            # Astro 文件路由，index.md 是首页
├── .github/workflows/
│   └── deploy.yml        # PR 构建验证与 GitHub Pages 部署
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

MVP 0.1 建立了项目骨架与中文首页，展示书、影、音、游四个分类。MVP 0.2 增加 GitHub Pages 自动部署工作流。文章和分类页留待后续阶段。
