你已经把活动页放到 GitHub，同事点开链接却看到一串文件名。仓库用来存放项目，GitHub Pages 可以把其中的网页发布成网站。两个地址的用途不同，交付前要分别打开检查。

## 先请 Codex 准备一份待发布副本

这个练习只用第 6 篇改好的网页。先在本机准备一个空文件夹。若之前没有做第 6 篇，可以换成你有权公开、没有个人资料的一份独立 HTML。

```text
请在当前练习目录新建“活动页发布稿”文件夹。将活动页-适配版.html 复制成其中的 docs/index.html，根目录另写一份简短 README.md。检查网页是否依赖本机绝对路径、外部资源、凭据或私人联系方式。报告最终文件树和发现的风险。只准备本地副本，不连接 GitHub，不上传、不发布。若源文件缺失或目标已存在就停下。
```

<!--FIG-->

## 只有决定公开以后才做的几步

1. 登录 GitHub，用新建仓库入口核对所有者，给练习仓库起名，例如 `repair-day-demo`。只有材料可以向所有人公开时才选 **Public**。重复使用旧仓库前，要考虑已有历史和其他人的工作。
2. 在空仓库选择上传现有文件的入口。把准备好的 `README.md` 和 `docs` 文件夹一起拖入。核对预览里的路径是 `docs/index.html`，别再套一层“活动页发布稿”。提交到自己的默认分支。若团队要求拉取请求，按规则走完审核合并流程。
3. 仓库中进入 **Settings → Pages**，在 **Build and deployment** 里选择 **Deploy from a branch**。选实际含网页的分支和 `/docs`，点击 **Save**。若项目已经有站点，先查现有来源，避免把在线内容换掉。
4. 到 **Actions** 查看对应提交的 Pages 部署结果。部署成功后回到 Pages，复制 GitHub 给出的站点地址。把站点链接写进 README，方便读者直达。

## 最后用读者身份打开

在未登录的浏览器里检查首页、图片和下载。遇到 404，先看最新部署是否成功，再查发布目录下有没有小写的 `index.html`。如果首页正常却丢了图片，检查大小写、相对路径和是否漏传了资源。发布后的站点地址、提交记录和检查结果一起留下，下次就有可靠的起点。

## 官方参考

- [GitHub 仓库快速入门](https://docs.github.com/zh/repositories/creating-and-managing-repositories/quickstart-for-repositories)
- [把文件上传到仓库](https://docs.github.com/zh/repositories/working-with-files/managing-files/adding-a-file-to-a-repository)
- [配置 GitHub Pages 发布来源](https://docs.github.com/zh/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
