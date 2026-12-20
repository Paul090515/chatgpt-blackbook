你正在 VS Code 里读一份小脚本，选中的几行正好是报错位置。IDE 扩展可以在编辑器中查看代码上下文。先确认它打开的是预期文件，再让 Codex 解释这段内容。

## 在编辑器打开 Codex

在 VS Code 的扩展面板搜索 OpenAI Codex，安装后从侧栏打开 Codex 面板。若工作区项目不同，先用编辑器的“文件 → 打开文件夹”选择目标项目。扩展能看到的内容受当前工作区和 Codex 权限设置影响。

新建一个 TypeScript 文件 `count.ts`，填入并选中这几行。

```typescript
const count = "3";
if (count > 2) {
  console.log("ready");
}
```

在 Codex 面板输入一个问题，要求先解释可能的类型问题，不改文件。发送前检查上下文区域是否显示文件路径或选区。如果没有出现，就在请求中用编辑器的文件引用功能明确附上该文件。

<!--FIG-->

## 让改动留在可核对范围

之后再要求给出一个最小修复，并先查看 diff。TypeScript 会指出字符串与数字的大小比较存在类型错误。JavaScript 运行时可能先把字符串转成数值，仍然输出 ready。想在源头明确数量的类型，可改为 `const count = 3;`。检查变更面板中只出现练习文件，然后在编辑器确认 diff。发现无关改动时，要求停止并解释每处改动，再由你决定是否保留。IDE 扩展命令和设置可以在命令面板中搜索 Codex 相关项，具体命令会随版本变化。

```text
请检查当前选中的代码，说明条件判断可能出现的问题。先只解释，不修改文件、不运行命令。接着提出一个单行的最小修复，区分类型检查结果与实际运行输出。
```

出现权限确认时先核对它准备运行的命令、读取文件和写入范围。只读解释无需扩大访问范围。若面板没有显示选区，重新选中代码并查看输入框的引用标签。完成后点开 diff，确认文件名和改动范围。解释正确不等于文件已经修改。

## 官方参考

- [Codex IDE 扩展](https://learn.chatgpt.com/docs/codex/ide)
- [IDE 扩展命令](https://learn.chatgpt.com/docs/developer-commands?surface=ide)
- [IDE 扩展设置](https://learn.chatgpt.com/docs/developer-settings?surface=ide)
