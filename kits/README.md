# 三个任务包 · Three practice kits

**中文** · [English](#english)

第一次试，打开 [weekly/paste.txt](weekly/paste.txt)，全文复制到能处理文本的助手。这一步无需上传文件。只看第一个场景就可以发现，漂亮的答案和能交给同事用的表格有时差两行代码框。

| 任务 | 给助手 | 自己留作验收 |
| --- | --- | --- |
| [周报](weekly/) | [复制版](weekly/paste.txt)，或只给 [input](weekly/input/) 和 [文件版指令](weekly/prompt.txt) | [变化表](weekly/expected.csv) · [两款工具的输出和复核](../comparison.md) |
| [照片](photos/) | [两张相机清单](photos/input/) 和 [指令](photos/prompt.txt) | [改名预览表](photos/expected.csv) |
| [选课](courses/) | 给能读网页的助手[这份含链接的指令](courses/prompt.txt) | [12 月 13 日核查表](courses/expected.csv) |

<a id="files"></a>

### 用文件练习

1. 新建一个空的练习目录，例如 practice。只把解压后的 `kits/weekly/input` 整个文件夹复制进去。相机练习改用 `kits/photos/input`，两项分开做。
2. 只将 practice 目录开放给助手，确认能读到 `input/01-harbor.txt` 或 `input/camera-a.csv`。从练习目录外复制对应的文件版指令。参考答案和历史回答留在外面。
3. 若已经打开 input 本身，改成“只读当前目录中列出的文件”。上传附件时改成“只读随附文件”。如果读取失败，周报可以改用上面的复制版。

### 检查结果

1. 周报和照片均使用虚构数据。选课需联网，来源内容会变。打开 expected.csv 时选 UTF-8。比较事实和证据，措辞可以不同。
2. 有不同结果时先记录具体工具、日期、输入方式和错误行。分享前移除个人信息。下载包内没有模型或安装脚本。

<a id="english"></a>

## English

Start by copying [weekly/paste.en.txt](weekly/paste.en.txt) into a chat. The source records are bilingual. The recorded runs used Chinese instructions.

| Task | Give the assistant | Keep for review |
| --- | --- | --- |
| [Digest](weekly/) | [Paste](weekly/paste.en.txt) or [input](weekly/input/) with [instructions](weekly/prompt.en.txt) | [Change sheet](weekly/expected.en.csv) · [Comparison](../comparison.en.md) |
| [Photos](photos/) | [Two inventories](photos/input/) and [instructions](photos/prompt.en.txt) | [Preview](photos/expected.csv) |
| [Courses](courses/) | [Instructions with URLs](courses/prompt.en.txt) for a browsing assistant | [Dec 13 snapshot](courses/expected.en.csv) |

<a id="files-en"></a>

### File practice

1. Create an empty folder called practice. Copy only the entire `kits/weekly/input` folder inside it. For photos, start with a separate empty folder and copy `kits/photos/input`.
2. Grant access to practice only. Check that the client can read `input/01-harbor.txt` or `input/camera-a.csv`. Paste the file instructions from outside practice. Keep answers and past runs out of view.
3. If you opened input itself, say “read only the listed files in the current folder.” For attachments say “read only the attached files.” If access fails, try the pasted digest.

Digest and photo data are fictional. Course pages require internet access and may change. Open CSV files as UTF-8. Compare the facts and sources, record specific discrepancies, and remove private data before sharing. No models or setup scripts are bundled.
