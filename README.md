# 语文 · 自习小站

高中语文学习用的纯静态网页，作业作品。四个页面，共用一套样式和脚本；无登录、无后台、无数据库、不收集信息。

## 文件结构

```
index.html    首页：标题 + 三个入口（自习室 / 作文真题 / 番茄钟）
zixi.html     自习室：视频标题列表（外链 B 站）+ 金句库（三分类切换）
zuowen.html   作文真题：74 题题库（年份/卷别筛选、搜索、排序）+ 写作思路（保存、清除、导出 TXT）+ 思路记录（导出 Markdown、备份/导入 JSON）
tomato.html   番茄钟：25 / 5 切换、时长可调、结束提醒、今日完成数
style.css     共用样式
script.js     共用逻辑（金句数据集中在文件顶部）
data-questions.js  作文题库数据（74 题，只有作文页加载）
assets/       图片视频占位，目前留空
```

## 上传到 GitHub Pages

前置：注册 GitHub 账号，装好 Git（或直接用网页上传）。

### 方式一：网页上传（不做命令行，最快）

1. 在 GitHub 右上角 **New repository** 建仓库，名字随意（如 `yuwen-site`），选 **Public**，不要勾选自动生成 README。
2. 进入仓库，点 **Add file → Upload files**，把本目录里的 `index.html`、`zixi.html`、`zuowen.html`、`tomato.html`、`style.css`、`script.js`、`data-questions.js` 和 `assets` 文件夹一起拖进去（保持都在根目录，index.html 不要放进子文件夹）。
3. 点 **Commit changes**。
4. 仓库页 **Settings → Pages**，Source 选 **Deploy from a branch**，Branch 选 **main**、目录选 **/(root)**，点 **Save**。
5. 等 1—2 分钟，页面顶部会出现网址：`https://你的用户名.github.io/yuwen-site/`，把这个链接发人即可，不用登录也能看。

### 方式二：命令行

```bash
cd 本目录
git init
git add .
git commit -m "init"
git branch -M main
git remote add origin https://github.com/你的用户名/yuwen-site.git
git push -u origin main
```

然后在仓库 Settings → Pages 里按上面第 4 步设置分支即可。

### 注意

- 仓库必须是 **Public**，Private 仓库的 Pages 需要付费方案。
- 上传后改内容，重新 commit/push，1 分钟左右自动更新，不用重新设置 Pages。
- 链接区分大小写：`index.html` 必须全小写。
- 首页文件名必须是 `index.html`，否则根路径打不开。
- 国内访问 `github.io` 可能偏慢，打不开时可换 Gitee Pages 或 Cloudflare Pages（步骤类似）。

## 换内容怎么改

- **视频清单**：直接改 `zixi.html` 里 `.video-list` 中每条的标题文字和 `href`。
- **金句库**：改 `script.js` 顶部的 `QUOTES` 数组。每个类别有 `name`（四个字的类名）、`color`（这一类的主色，按钮和高亮都跟着它）、`items`（句子列表，一条一个字符串）。加句子直接往 `items` 里加一行，统一格式为「句子——《出处》作者」。
- **作文题目**：改 `data-questions.js` 里的 `QUESTIONS` 数组，字段为 `year` / `paper` / `region` / `section` / `score` / `no` / `intro` / `stem` / `req` / `note`。加一题就复制一条对象改内容；`note` 里的「【官方题名】"×××"」会被自动抽出来当卡片小标题。
- **页脚三项**：四个页面的 `<footer>` 里「来源说明 / 最后更新 / 反馈方式」都已留空位，直接替换括号内容。

## 数据说明

- 作文思路：存 `localStorage`，键名 `yuwen.essay.draft.v2`，按「年份+卷别+题型+题号」各存一份。
- 上次翻到第几题：存 `localStorage`，键名 `yuwen.essay.pos.v2`，刷新后回到同一题。
- 番茄钟今日数：存 `localStorage`，键名 `yuwen.tomato.v1`，按日期存，隔天归零。
- 清空浏览器数据会丢失，重要思路请用「导出 txt」保存。

## 验收清单

- [x] 首页三个入口能跳转
- [x] 导航可切换，当前页高亮
- [x] 视频标题新窗口打开，点击时提示将离开本站
- [x] 复制按钮有「已复制」提示
- [x] 作文思路刷新不丢，可清除、可导出 TXT
- [x] 真题 74 道，可按年份、卷别筛选，可搜索、可切换新旧排序，计数随筛选变化
- [x] 每道题单独写思路，保存后进「思路记录」，可导出 Markdown、备份与导入 JSON
- [x] 番茄钟计时准确（按时间戳校正），结束有声音 + 弹窗
- [x] 今日完成数显示
- [x] 手机 / 平板 / 电脑自适应，按钮不小于 44px
- [x] 页脚三项留有空位
