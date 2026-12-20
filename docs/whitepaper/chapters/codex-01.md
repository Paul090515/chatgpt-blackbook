手头有一份电脑上的文件，想让 Codex 帮你改。第一步是选一个能看到这份文件的入口。先让它列出练习文件名，核对路径，再决定要它做什么。

## 打开 Codex

从章末的官方快速入门选择系统，安装 ChatGPT 桌面应用，打开后登录。macOS、Windows 和受支持的 Linux 发行版都有桌面入口。也可以从 ChatGPT 网页版进入 Codex。登录方式和功能会根据计划与工作区设置变化。

<!--FIG-->

桌面端在产品切换器中选择 Codex。需要它查看本机文件时，再打开包含相关文件的文件夹。只询问写法时，不必选本地项目。

## 认清四种入口

- 桌面应用可以打开本地文件夹、组织项目和对话，并查看进度与产物。
- 命令行 CLI 从指定目录启动。在该目录里运行 `codex`，或从别处运行 `codex -C "项目路径"`。CLI 不显示桌面端的 Projects 列表。
- IDE 扩展使用编辑器当前打开的文件夹或 workspace 作为本地项目。多根 workspace 要确认选中正确根目录。
- 云端任务使用托管环境，文件、依赖和网络范围可能与本机不同。桌面或网页端如有 **Work in → Cloud**，可选择云端任务。如果能看到 **Default environment**，可先用模拟数据做独立任务。电脑里的文件不会自动出现在云端。

## 第一次只读试用

```text
我正在熟悉 Codex。请先告诉我当前工作位置。如果已打开工作区，只读取顶层文件名与扩展名，不读取正文，不修改文件、不运行脚本、不联网。最后列出我可以手动核对的路径和文件数。如果没有打开本地工作区，请告诉我如何选择练习文件夹。
```

结果应说明是否真的有本地工作区，不能凭空报出文件数。接下来按需要选择桌面端、CLI 或 IDE，再查看第 2 篇。

## 官方参考

- [云端任务与环境选择](https://learn.chatgpt.com/docs/environments/cloud-environments)

- [桌面应用快速开始](https://learn.chatgpt.com/docs/quickstart)
- [Codex 命令行](https://learn.chatgpt.com/docs/codex/cli)
- [Codex IDE 扩展](https://learn.chatgpt.com/docs/codex/ide)
