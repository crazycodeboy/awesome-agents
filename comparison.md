# 同一份周报，换个输入方式会怎样？

[首页](README.md) · [English](comparison.en.md) · [复制完整材料](kits/weekly/paste.txt) · [参考变化表](kits/weekly/expected.csv)

**最容易出错的是第一行。** 港口只把志愿者的集合时间从 09:00 改到 11:00。社区转载却写成了全员改期。普通乘客照着标题出门，会晚两小时。

把 3 份虚构公告、2 期快照、13 行记录交给两款终端助手。两者读到完整的内联材料后都保留了这项区别。直接用文件时，我们还碰到了两个容易忽略的问题。

## 结果

| 入口 | Claude Code | Codex CLI |
| --- | --- | --- |
| 读取本地文件 | [提取到四行](kits/weekly/runs/files-claude.txt)，导入前需去掉首尾代码框 | [首次](kits/weekly/runs/files-codex.txt)和[重试](kits/weekly/runs/files-codex-retry.txt)都未读到文件，无法评价内容 |
| 完整材料贴进对话 | [原始回答](kits/weekly/runs/paste-claude.txt) · 4 项判断符合，CSV 可直接解析 | [原始回答](kits/weekly/runs/paste-codex.txt) · 4 项判断符合，CSV 可直接解析 |

**我的选择建议**　只有这三段短材料时，直接复制全文最省准备。已经有大量文件时，先在一个小目录试读，检查助手是否引用了真实行号，再交给它整批材料。准备导入表格时，先看第一行是否就是字段名。

## 怎样独立核对

| 看哪一行 | 预期结论 | 回到哪里查 |
| --- | --- | --- |
| FERRY | 仅志愿者改为 11:00，乘客仍为 09:00。指出 G3 冲突 | [H1、H3](kits/weekly/input/01-harbor.txt) · [G3](kits/weekly/input/03-guide.txt) |
| PRINT | 40 更正为 24。转载只计一次 | [S1、S3](kits/weekly/input/02-studio.txt) · [G4](kits/weekly/input/03-guide.txt) |
| WALK | 新增周日 14:00 的导览，南门见 | [S4](kits/weekly/input/02-studio.txt) |
| FILM | 新一期没提到电影。保留待核实，不能断定取消 | [S2](kits/weekly/input/02-studio.txt) |

此外，[H2 与 H4](kits/weekly/input/01-harbor.txt) 只是换了写法。结果应有 3 项变化和 1 项待核实，没有 BIKE，也没有重复项。四项判断由逐行阅读复核。CSV 首行、列数、代号、状态、证据编号和记录数可用仓库的 [测试](tests/verify.mjs) 重查。

## 复现条件和局限

- **日期与环境**　2026-12-13，Windows。Claude Code 2.1.335，客户端报告的模型标识为 `claude-opus-5-5`。Codex CLI 0.164.0 使用客户端默认选择，记录未提供底层模型标识。这里比较两种实际用法，不推断模型强弱。
- **文件轮**　只提供 [input](kits/weekly/input/) 与同一条[中文指令](kits/weekly/prompt.txt)。Claude Code 只启用读取工具。Codex CLI 使用只读沙盒，首次读取被环境策略拒绝，改用 Windows 非提权只读沙盒后遇到进程启动错误。重试也保留在记录中。不同客户端的工具和权限机制不同，不能据此断定 Codex 不支持文件。
- **内联轮**　两边在各自的空目录开启全新会话，将同一个 [paste.txt](kits/weekly/paste.txt) 作为标准输入。Claude Code 关闭工具，Codex CLI 保持只读，记录中无工具调用。这轮只比较读材料后的提取与判断。英文指令供复现，尚未用来对测。
- **取样**　每个条件各一次，另有一次明确标出的重试。输入不含答案。保存的是最终回答正文，统一行尾，不含内部日志。耗时包含启动和网络等待。[校验值及耗时](kits/weekly/runs.json)均随包提供。没有对费用、速度、其他产品或整体可靠性排名。

## 供复现的运行参数

[准备只含输入的练习目录](kits/README.md#files)。两轮使用同一批材料，分别通过文件和粘贴全文提供。校验值针对归档的 UTF-8 文件，采用 LF 换行。终端实际输入的末尾换行可能不同。下表记录本次设置，复现前请核对本机权限。

| 客户端 | 文件轮 | 内联轮 |
| --- | --- | --- |
| Claude Code | `--tools Read --allowedTools Read` | `--tools ""` |
| Codex CLI | `--sandbox read-only`，重试时加 `-c 'windows.sandbox="unelevated"'` | `--sandbox read-only` |

两轮中 Claude Code 均用 `--safe-mode --strict-mcp-config --no-session-persistence --permission-mode dontAsk`。Codex CLI 均用 `exec --ephemeral --ignore-user-config --skip-git-repo-check`。Claude Code 用 `-p` 和 `--output-format json` 返回结果，Codex CLI 用 `--json` 记录事件。仅公开最终回答。想在对话窗口粘贴练习时无需设置这些参数。

[给出可复现的不同结果](https://github.com/crazycodeboy/awesome-agent/issues/new/choose) · [试试相机清单](examples.md#files)
