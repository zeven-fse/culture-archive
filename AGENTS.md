# culture-archive 协作说明

- 本项目使用 Astro 静态构建和 npm 锁文件，部署到 GitHub Pages 的 `/culture-archive/`。优先复用现有布局与组件，使用 CSS 和少量原生 JavaScript。设计以 [docs/design.md](docs/design.md) 为准。
- 按任务范围修改代码。公开仓库仅收录已确认公开的内容和持久化项目规范。正式文章、个人数据、任务对话和隔离测试素材各有独立边界，测试文章应在仓库外的临时副本中创建与构建。
- Markdown 文章根据分区放入 `src/content/reviews/` 或 `src/content/short-posts/`，使用 `src/content.config.ts` 的校验和统一 `/culture-archive/articles/{slug}/` 路由。已发布文章保留原 slug，两个集合均可为空。维护流程见 [docs/publishing.md](docs/publishing.md)。
- 开始时检查当前分支、工作区和未提交变更，获取 `origin/main`。已有开发分支和 PR 时沿用它们。新任务从最新远端 `main` 建立独立分支。保留既有未提交变更，必要时使用独立工作树。推送开发分支并创建或更新指向 `main` 的 PR。
- 提交前实际运行 `npm ci`、`npm run check`、`npm run build` 和 `git diff --check`。界面变更还要验证桌面和移动端、键盘操作、GitHub Pages 子路径及相关交互。检查正式构建的路由与内容，确认未包含隔离测试素材。
- 创建 PR 后查看 GitHub Actions 的构建、上传和部署结果。交付时附上 PR、实际测试记录和相关预览或截图，分别说明实测结果、代码审查结论和未验证项。

## 职责、独立审查与合并

- 用户决定需求、授权范围、内容公开和重大决策。Codex 实现、测试、提交开发分支和创建或更新 PR。Web ChatGPT 通过 GitHub 插件独立审查开发 PR，并负责文章维护。GitHub Actions 自动构建和部署静态网站。
- 对已明确授权的常规功能、Bug 修复、代码重构、文档维护及文章发布，ChatGPT 在审查通过后可以合并，无需用户重复确认。合并前核对最新 PR 提交已审查、范围符合授权、必要测试和该提交的 CI 通过、PR 无冲突、满足实际仓库保护规则，且变更仅包含已授权的内容。
- 重大视觉变更、架构调整、权限变更、额外费用、文章删除及内容公开均须有用户明确授权。使用独立分支和 PR，遵守仓库保护规则。开发者自检是测试证据，开发 PR 的独立审查由 Web ChatGPT 直接通过 GitHub 插件完成。
