# Zeven 设计规范

## 字体与首页

- Zeven、Reviews 和 Short posts 使用 Georgia 衬线字族，`letter-spacing: normal`，保留字体自身的字距。文章标题共用该衬线字族，中文依次使用可用的 Songti SC、Noto Serif CJK SC、SimSun 等系统字体。中文正文保持系统无衬线字体。
- 首页采用居中的 `42rem` 阅读栏，内容为站名、一句定位和两个分区。Reviews 收录书影音游评论及衍生反思，Short posts 收录独立短反思。各分区只列标题链接，发布日期用于降序排序。
- Reviews 和 Short posts 的文章标题使用 `0.08em` 下划线粗细和 `0.1em` 偏移，随文字自然换行。鼠标悬停只改变文字及下划线颜色，移入和移出均使用 `color 0.2s linear`。浅色默认 `#365544`、悬停 `#607366`，深色默认 `#c0d6bb`、悬停 `#8d9f88`。悬停色只用于支持悬停的精细指针，系统启用减少动态效果时立即切换颜色。保留标题链接的现有点击范围和键盘焦点提示。
- 各分区独立分页，默认每页 5 篇，可选 5、10、20、30、50、100 篇。更改篇数后本分区回到第一页。空分区显示空状态，单页隐藏翻页按钮，禁用 JavaScript 时可阅读完整列表。
- 现有全站浅色和深色配色分别以 `#f8f7f2` 和 `#1b1d19` 为背景。页面强调文字、留白和清晰的键盘焦点。参考 Apple 中国官网的排版质量和层级。[参考网站](https://www.apple.com.cn/)

## Favicon

黑白 Z 字形、直角边框、叠层和紧凑裁切以用户确认的 `public/zeven-favicon.svg` 原文件为准。深浅色共用同一图标。派生资源按原 SVG 的整个方形画布等比例导出，保留笔画、边距和颜色。

| 资源 | 格式与尺寸 |
| --- | --- |
| `public/zeven-favicon.svg` | 主图标，SVG 原文件，`710 × 710` 画布，声明 `sizes="any"` |
| `public/favicon-16x16.png`、`public/favicon-32x32.png`、`public/favicon-48x48.png` | 对应尺寸的 PNG 兼容图标 |
| `public/favicon.ico` | ICO 兼容图标，包含 `16 × 16`、`32 × 32`、`48 × 48` 三帧 |
| `public/apple-touch-icon.png` | `180 × 180` PNG，供 Apple Touch Icon 使用 |

首页和文章页由 `SiteLayout.astro` 统一声明资源。图标路径取自 Astro 的 `BASE_URL`，生产网址使用 `/culture-archive/` 前缀。

## 主题与阅读

- 首页和文章页共用一个双状态主题开关。首次访问随系统，系统变化会更新未手动设置的页面。手动切换将浅色或深色存入 `localStorage` 的 `zeven-theme`，页面头部在渲染前恢复偏好。开关可用键盘操作，滑块在左侧表示浅色，在右侧表示深色。
- 文章页顶部栏按 Zeven 首页链接、目录、主题开关的顺序排列。向下滚动隐藏，向上滚动重新显示。导航使用 sticky 定位与位移过渡，保持正文位置。目录打开或导航获得键盘焦点时保留导航，隐藏时控件从焦点顺序移除。
- 目录从 Astro 提供的 Markdown H2/H3 标题及锚点生成，按文档顺序排列，H3 缩进到所属 H2 下。无 H2/H3 的文章隐藏目录入口。目录覆盖视口并独立滚动，背景正文暂停滚动和交互。打开时聚焦第一项，Tab 在顶部导航和目录中循环，按 Escape 或同一按钮关闭后把焦点交还按钮。选择章节后关闭目录，聚焦对应标题并留出顶部栏的空间。尊重系统的减少动态效果设置。

## 参考实测参数与 Zeven 实现

以下参考值来自参考站的 Chrome DevTools 检查、滚动记录和公开样式表。Zeven 采用与自身版式相容的行为和尺寸，并独立实现。[参考首页](https://darioamodei.com/) · [参考长文](https://darioamodei.com/essay/the-adolescence-of-technology)

| 部位 | 参考实测 | Zeven 的实现选择 |
| --- | --- | --- |
| 首页文章标题链接 | Essays 与 Short posts 共用下划线规则。粗细 `0.08em`、偏移 `0.1em`、颜色过渡 `0.2s linear`。公开 CSS 中浅色为 `#1f1e1d` → `#5e5d59`，深色为 `#f0eee6` → `#b0aea5` | 采用相同的下划线与颜色过渡，沿用 Zeven 的字号、行高、布局和主题配色 |
| 主题开关 | checkbox；外壳 `40 × 20px`、`1px solid #1f1e1d`、圆角 `32px`、背景 `#faf9f5`、`translateY(-2px)`；深浅色共用外壳 | 沿用实测外壳，采用 `14px` 滑块及 `44 × 44px` 点击区，使用有名称的 `switch` |
| 顶栏 | `position: sticky`、`top: 0`、约 `53.8px` 高、`padding: 15px 0 10px`、`margin: 15px 0 25px`；内部 flex 居中并两端对齐；名称 `28.8px`、字重 `600`、行高 `28.8px`、自然字距；`z-index: 5`、无阴影或模糊；目录按钮 `44 × 44px` | 沿用尺寸和层级，名称用本站衬线字族，背景用站点当前主题 |
| 顶栏过渡 | `transform` 为 `0.3s cubic-bezier(0.165, 0.84, 0.44, 1)`，背景 `0.2s`；隐藏时 `translateY(-80px)`，显示时 `transform: none`，滚动时显示位置为 `0px` | 同方向累计 `24px` 触发切换，距页面顶部 `80px` 内保持显示。触发阈值为 Zeven 自定 |
| 目录覆盖层 | 独立 `nav`，`position: fixed` 覆盖视口；`padding: 130px 0 25px`、`overflow-y: auto`、`z-index: 4`；展开 `display: block`，关闭 `display: none`；颜色与背景过渡 `0.2s` | 沿用层级、间距和过渡，用 `hidden` 控制关闭状态。焦点管理、滚动锁定、稳定滚动条槽、关闭行为和锚点 `68px` 顶部避让均为 Zeven 的实现 |
