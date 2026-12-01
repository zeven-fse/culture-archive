# culture-archive
A personal archive of cultural reflections.

「个人文化档案」用来收录已完成的书评、影评、音乐与播客感悟、游戏评论和跨领域反思。

## 技术栈

- Astro 7.4.13，构建时生成静态 HTML，供 GitHub Pages 托管。
- TypeScript 6.0.3，使用 Astro 的严格类型配置。`@astrojs/check` 也会检查 `.astro` 文件。
- Markdown + YAML Frontmatter，将正文和页面元数据放在同一份源文件中。
- npm，使用 `package-lock.json` 锁定依赖，便于复现构建。

Astro 要求 Node.js `>=22.23.4` 和 npm `>=9.6.5`。本阶段使用 Node.js `24.22.3` 和 npm `11.19.1` 验证。

## 目录结构

```text
.
├── src/
│   ├── layouts/          # 公用页面结构、元数据和基础样式
│   └── pages/            # Astro 文件路由，index.md 是首页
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

GitHub Pages 项目站点的目标地址为 `https://zeven-fse.github.io/culture-archive/`。Astro 的 `site` 配置为 `https://zeven-fse.github.io`，`base` 配置为 `/culture-archive`，开发和生产预览均使用该子路径。

后续在 Astro 模板里拼接站内路径或引用 `public/` 静态文件时，从 `import.meta.env.BASE_URL` 生成 URL。导入 `src/` 内的资源可让 Astro 处理构建后的资源路径。Markdown 里的站内链接可以使用相对于当前页面的路径。

## 开发进度

MVP 0.1 已建立项目骨架与中文首页，展示书、影、音、游四个分类。文章、分类页和 GitHub Pages 自动部署留待后续阶段。
