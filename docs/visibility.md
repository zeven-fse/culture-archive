# Zeven 文章可见性

GitHub Pages 托管页面外壳。启用 Supabase 后，浏览器用 JavaScript 获取文章。未配置期间保留原静态站点，**私人文章始终不得写入 Git、构建产物、静态配置或 PR**。

## 当前项目

数据库结构和初始文章已导入。不要重复执行初始化 SQL、迁移包或旧版导入脚本。站主记录只能由管理员核对 Auth 用户 UUID 后单独绑定，站主表为空时所有请求都没有管理权。公开仓库只能包含浏览器公钥，勿提交 Auth 用户信息。

## 新环境初始化参考

1. 在独立的 Supabase 项目关闭公开注册和匿名登录。在 Authentication → Users 创建唯一的站主邮箱密码账号。只在 Supabase 设置密码。应用 `supabase/visibility.sql` 后，由项目管理员在 SQL 编辑器执行下列语句，把占位符换成已核对的用户 UUID。禁止根据注册顺序自动授权。

   ```sql
   insert into zeven_private.owner (user_id) values ('<owner-uuid>');
   ```

2. 在完整 Git 检出运行 `node scripts/legacy.mjs > ../legacy.json`。一次性导出固定版本已公开的七篇文章和十一张配图。只对空表导入，遇到重名必须停止，避免重新公开已撤回的文章。通过受信任的数据库连接将 JSON 数组绑定为参数 $1，不要把数据拼成 SQL。导入后对比 slug、分区、日期、标题、Markdown 和每张图片的原始字节。

   ```sql
   insert into public.zeven_articles (slug, section, title, published_at, markdown, images, is_public)
   select slug, section, title, published_at, markdown, images, is_public
   from jsonb_populate_recordset(null::public.zeven_articles, $1::jsonb);
   ```

3. 用环境变量 `PUBLIC_ZEVEN_URL` 和 `PUBLIC_ZEVEN_KEY` 先在隔离副本中构建。只用项目 URL 和 `sb_publishable_` 开头的浏览器公钥。**禁止**使用管理员密钥、数据库密码、站主密码或访问令牌。检查生成目录没有正文、旧图及私文信息。
4. 实测访客、无权限账号及站主的文章列表、直接链接、登录、预览、取消、确认公开、撤回、退出和后退。验证游客连同数据接口都只能读公开行。旧预览必须在文章改动后失效。核对现有七个网址、目录、移动端、主题和分页。
5. 验证后才将项目 URL 和公钥填入 `src/data/production.json` 并随切换一起移除迁移完成的旧正文与图片。部署后重复检查。不得回滚到包含已撤回正文或配图的静态版本。

## 启用后的发布流程

通过受信任的数据库工具导入站主指定的 Markdown。写入 `section`、`title`、`published_at`、`markdown` 和可选的 `images`。省略 `slug`、`revision`、`is_public`，新文章自动使用随机标识，默认仅站主可见。仅收录正文中实际使用的本地图片，路径为键，PNG、JPEG、WebP 或 GIF 的 base64 数据 URL 为值。不得附带私密注释、无关图片、未授权元数据或凭证。公开后访问者可以读到这行数据的原文和配图。改稿时同时将 `is_public` 设为 false，核对版本后由站主重新决定是否公开。

站主在首页登录，打开文章后选择「预览并公开」，读到末尾再点「确认公开」。已公开文章可选择「改为仅自己可见」并确认撤回。撤回影响后续请求，不能抹去历史提交、缓存和他人持有的副本。只有站主可以操作可见性。网站没有注册、编辑、删除或批量公开入口。关闭页面所在标签或退出登录后需重新登录。
