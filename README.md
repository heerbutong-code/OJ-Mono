# OJ Mono

[简体中文](#简体中文) · [English](#english) · [Download ZIP](https://github.com/heerbutong-code/OJ-Mono/archive/refs/heads/main.zip)

## 简体中文

OJ Mono 是一款 Chrome 扩展，让你在牛客、洛谷和码蹄集刷题时，用 **Monaco** 等宽字体查看和编辑代码。代码和行号一起换字体，字号、配色和语法高亮仍由网站控制。

### 支持的网站

| 网站 | 生效位置 | 页面路径 |
| --- | --- | --- |
| [牛客竞赛](https://ac.nowcoder.com/acm/problem/list) | 比赛题目和竞赛题库的代码编辑器 | `ac.nowcoder.com/acm/*` |
| [牛客题霸](https://www.nowcoder.com/practice/f51c317e745649c0900996fd3f683aed) | 练习题的代码编辑器 | `nowcoder.com/practice/*` |
| [洛谷](https://www.luogu.com.cn/problem/P5728#submit) | 仅「提交答案 → 提交代码」输入框和行号 | `luogu.com.cn/problem/*` |
| [码蹄集](https://www.matiji.net/) | 刷题页右侧的代码编辑器 | `matiji.net/exam/brushquestion/*` |

### 安装

1. [下载 ZIP](https://github.com/heerbutong-code/OJ-Mono/archive/refs/heads/main.zip) 并解压到一个可以长期保留的文件夹。
2. 准备 Monaco 字体。扩展会先查找系统中安装的 Monaco。如果浏览器找不到它，可以把你有权使用的 `Monaco.ttf` 放到 `manifest.json` 旁边。字体文件需自行提供。
3. 打开 `chrome://extensions/`，开启「开发者模式」，点击「加载未打包的扩展程序」，选择包含 `manifest.json` 的文件夹。
4. 刷新已打开的题目页。之后打开支持的页面时，扩展会自动生效。

### 字体看起来没变？

如果 Monaco 不可用，浏览器会依次尝试 Consolas 和默认等宽字体。可以在 Chrome 开发者工具里选中一段代码文字，在 **Computed → Rendered Fonts** 查看实际渲染的字体。添加字体文件或更新扩展后，请在扩展管理页重新加载 OJ Mono，再刷新题目页。

### 工作方式

OJ Mono 在本地应用样式。在牛客题霸和码蹄集，它还会同步编辑器的字体设置，让光标和选区按新的字符宽度定位。扩展不收集或上传代码。

## English

OJ Mono is a Chrome extension that sets code and line numbers in **Monaco** on Nowcoder, Luogu and Matiji. Each site still controls font size, colors and syntax highlighting.

### Supported sites

| Site | Where it works | Page path |
| --- | --- | --- |
| [Nowcoder Contests](https://ac.nowcoder.com/acm/problem/list) | Code editors for contests and the problem archive | `ac.nowcoder.com/acm/*` |
| [Nowcoder Practice](https://www.nowcoder.com/practice/f51c317e745649c0900996fd3f683aed) | Practice problem editor | `nowcoder.com/practice/*` |
| [Luogu](https://www.luogu.com.cn/problem/P5728#submit) | Only the code box and line numbers under **提交答案 → 提交代码** | `luogu.com.cn/problem/*` |
| [Matiji](https://www.matiji.net/) | Right-hand code editor on practice pages | `matiji.net/exam/brushquestion/*` |

### Installation

1. [Download the ZIP](https://github.com/heerbutong-code/OJ-Mono/archive/refs/heads/main.zip) and extract it to a folder you can keep in place.
2. Provide your own copy of Monaco. The extension first looks for Monaco on your system. If Chrome cannot find it, place a copy of `Monaco.ttf` that you have permission to use alongside `manifest.json`.
3. Open `chrome://extensions/`, enable **Developer mode**, click **Load unpacked** and select the folder containing `manifest.json`.
4. Refresh any open problem tabs. OJ Mono applies automatically when you open a supported page.

### Still seeing the old font?

If Monaco is unavailable, Chrome falls back to Consolas, then to the default monospace font. To check which font Chrome is using, inspect a piece of code in DevTools and look under **Computed → Rendered Fonts**. After adding a font file or updating the extension, reload OJ Mono on the extensions page and refresh the problem tab.

### How it works

OJ Mono applies styles locally. On Nowcoder Practice and Matiji, it also updates the editor’s font settings so the cursor and text selection align with the new character widths. The extension does not collect or upload your code.
