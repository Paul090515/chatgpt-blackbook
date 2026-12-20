如果习惯用键盘工作，可以在终端里和 Codex 对话。先确认命令可用，再从工作目录开始。终端里看到的目录名很重要，因为 Codex 会把当前项目作为工作范围。

## 从终端启动

打开 macOS“终端”或 Windows PowerShell，输入 `codex --version`。编写时核对的版本为 `codex-cli 0.177.3`。如果找不到命令，请先按章末官方文档安装。已有 npm 并允许全局安装时，可运行 `npm install --global @openai/codex`，然后重新打开终端检查版本。

新建空文件夹“CLI 练习”，在终端输入 `cd `，留一个空格，再把文件夹拖进终端。按回车后输入 `pwd`，在 PowerShell 也可以用 `Get-Location`。终端应显示练习文件夹的完整路径。Mac 和 Windows 的路径写法不同，照抄自己的结果。

<!--FIG-->

## 先做只读检查

在当前目录写一份虚构需求，或先不建文件，直接问目录情况。

```bash
codex --version
codex
```

第一次运行 `codex`，按提示选择 ChatGPT 账号登录，核对登录页面域名和账号。若被问到是否信任目录，先确认这里是刚建的练习目录。进入 CLI 后，输入下面的只读请求。

```text
请只查看当前练习目录的一级文件名，不打开文件、不修改任何内容。只列出名称，并告诉我你识别到的当前项目目录。若无法访问目录，就停下说明原因。
```

检查输出是否只包含当前目录。若要查看会话状态，输入 `/status`，核对当前目录、模型和权限信息。输入一个 `/`，就可以在弹出列表中查找当前版本支持的命令。

## 结束和恢复

在 CLI 输入 `/exit` 或 `/quit` 结束会话。之后运行 `codex resume`，默认打开会话选择器。也可用 `codex resume --last` 继续最近一次会话。运行 `codex resume --help` 可查看当前版本支持的选项。恢复后先运行 `/status`，确认目录仍是“CLI 练习”。找不到会话时，检查是否以另一个账号或另一个工作目录启动。对于同一任务，恢复原会话比另开会话更容易保留上下文。

## 官方参考

- [Codex 命令行](https://learn.chatgpt.com/docs/codex/cli)
- [命令行斜杠命令](https://learn.chatgpt.com/docs/developer-commands?surface=cli)
- [ChatGPT 登录方式](https://learn.chatgpt.com/docs/sign-in-with-chatgpt)
