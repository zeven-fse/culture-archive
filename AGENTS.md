# culture-archive 协作说明

- 本项目使用 Astro 静态构建和 npm 锁文件，部署到 GitHub Pages 的 `/culture-archive/`。优先复用现有布局与组件，使用 CSS 和少量原生 JavaScript。设计以 [docs/design.md](docs/design.md) 为准。
- 按任务范围修改代码。公开仓库仅收录已确认公开的内容和持久化项目规范。正式文章、个人数据、任务对话和隔离测试素材各有独立边界，测试文章应在仓库外的临时副本中创建与构建。
- Markdown 文章根据分区放入 `src/content/reviews/` 或 `src/content/short-posts/`，使用 `src/content.config.ts` 的校验和统一 `/culture-archive/articles/{slug}/` 路由。已发布文章保留原 slug，两个集合均可为空。维护流程见 [docs/publishing.md](docs/publishing.md)。真实文章导入和最终发布体验验收留待 MVP 1.0。公开仓库只提交经确认可公开的终稿和资源，草稿和私人素材保存在仓库外。
- 开始时检查当前分支、工作区和未提交变更，获取 `origin/main` 并确认相关前序变更已合并。基于最新远端 `main` 建立任务指定的独立分支。保留既有未提交变更，必要时使用独立工作树。交付时推送开发分支并向 `main` 创建 PR，合并由仓库维护者决定。
- 提交前实际运行 `npm ci`、`npm run check`、`npm run build` 和 `git diff --check`。界面变更还要验证桌面和移动端、键盘操作、GitHub Pages 子路径及相关交互。检查正式构建的路由与内容，确认未包含隔离测试素材。
- 创建 PR 后查看 GitHub Actions 的构建、上传和部署结果。交付时附上 PR、实际测试记录和相关预览或截图，分别说明实测结果、代码审查结论和未验证项。
