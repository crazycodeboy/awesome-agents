<h1 align="center"><img src="assets/banner.png" width="100%" alt="Awesome Agent · AI 智能体发现周刊"></h1>

<p align="center"><a href="https://awesome.re"><img src="assets/icons/awesome.svg" alt="Awesome"></a> &nbsp; <a href="https://github.com/crazycodeboy/awesome-agent/releases/latest/download/awesome-agent.html"><img src="assets/icons/download.svg" alt="Offline HTML"></a> &nbsp; <a href="https://github.com/crazycodeboy"><img src="assets/icons/author.svg" alt="Follow crazycodeboy on GitHub"></a> &nbsp; <a href="README.en.md">English</a></p>

<p align="center"><a href="field/receipt/README.md">实测</a> · <a href="#agents">找助手</a> · <a href="weekly/001.md">周刊</a> · <a href="updates.md">更新</a> · <a href="answers.md">问答</a></p>

## <img src="assets/icons/bullseye.svg" width="26" height="26" alt=""> 简报没收到。先别急着重跑。

我让 Claude Code 读三次销售表。一次正常，一次故意不放表，最后一次不建收件文件夹。**三次命令都正常结束，只有第一份到了。**

| 本机试验 | 助手交回什么 | 收件夹 |
| --- | --- | --- |
| [正常](field/receipt/normal.json) | 末行 51，合计 86 | 收到，逐字一致 |
| [缺表](field/receipt/missing-file.json) | 未读到 sales.csv | 我让脚本停止投递 |
| [缺收件夹](field/receipt/missing-inbox.json) | 末行 88，合计 123 | 写入失败 |

我先查任务有没有启动，再看读表记录。我要求它抄出末行。**没抄，先分清是没读到还是回答里省了。末行和总数都对，再查投递记录。**

**[看三次运行和原始回答](field/receipt/README.md)** · [切换三次收件结果](https://github.com/crazycodeboy/awesome-agent/releases/latest/download/awesome-agent.html)

> 这是我在开机状态下做的两个故障试验和一次正常对照。脚本负责计时与本地投递，Claude Code 只读文件。没有给群聊发消息，也没测试关机或厂商的定时服务。

<a id="agents"></a>

## <img src="assets/icons/rocket.svg" width="26" height="26" alt=""> 找一个适合明早的助手

**选了 WorkBuddy 云端任务，开着电脑也读不到桌面上的表。** 换成本地任务，电脑和客户端都得开着。只查公开网页可以关机，但云端任务没法直接把简报推到企业微信。

**[第 001 期 · 能关机吗？](weekly/001.md)** · [样表练习](weekly/001.md#dry-run) · [周刊目录](weekly/README.md)

关机条件按官方文档整理。我们没关机实测。

<details>
<summary><strong>换件事试试 · 15 个入口</strong></summary>

| 手头的事 | 先看这几款 |
| --- | --- |
| 想让它每天早上准时交一份简报 | [腾讯 WorkBuddy](agents.md#workbuddy) · [Claude (Cowork)](agents.md#claude) |
| 把材料做成三页演示，交给同事修改 | [Kimi Agent](agents.md#kimi) · [WPS 灵犀专业版](agents.md#wps) · [Manus](agents.md#manus) |
| 开会前翻邮件，或从团队页面找进展 | [Claude Duet](agents.md#duet) · [Notion Agent](agents.md#notion) |
| 查几家酒店的细则，做成一份对比 | [ChatGPT Deep Research](agents.md#research) · [Gemini Deep Research](agents.md#gemini) |
| 找回扣子旧工作区，核对国内和国际入口 | [TRAE 轻量版（原扣子）](agents.md#trae) · [Coze 国际版](agents.md#coze) |
| 习惯在终端里批量读文件 | [Claude Code](agents.md#claudecode) · [Codex CLI](agents.md#codex) |
| 自己部署，接到聊天工具或研究环境 | [OpenClaw](agents.md#openclaw) · [DeerFlow](agents.md#deerflow) |

</details>

[查费用、地区与限制](agents.md) · [开发参考](agents.md#build) · [任务显示完成，为什么群里没有早报？](answers.md#delivered)

## <img src="assets/icons/sparkles.svg" width="26" height="26" alt=""> 本周我会改的两个设置

- **12/11**　[扣子改名了，哪些链接要换？](updates.md#bookmark)
  先改个人版书签，再找回一份旧稿。已部署的服务别跟着改地址。

- **12/10**　[Claude Duet 取消候补名单，值得接入邮箱吗？](updates.md#duet-launch)
  先看账号地区和连着哪个邮箱。只读公开新闻，我不会接工作邮箱。

<details>
<summary><strong>另外两条 · WorkBuddy</strong></summary>

- **12/10**　[WorkBuddy 修了一个锁屏后仍会运行的问题](updates.md#lock)
- **12/09**　[WorkBuddy 写方案时，怎么岔开问一句？](updates.md#aside)

</details>

<a id="tasks"></a>
<a id="group-trip"></a>
<a id="group-inbox"></a>
<a id="group-brief"></a>
<a id="group-course"></a>

## <img src="assets/icons/open_book.svg" width="26" height="26" alt=""> 上一次，我把同一份材料喂了两遍

**三份模拟公告，两款助手都找出了三处变化。换成读文件，麻烦来了。**

Claude Code 交回的表格要删掉首尾两行才能导入。Codex CLI 在这台 Windows 电脑上两次没读到原文。再遇到一堆附件，我会先让助手从每份文件里各摘一句。少读一份，当场就能发现。

[五份原始回答](comparison.md) · [模拟材料](kits/weekly/paste.txt)

<details>
<summary><strong>展开 8 个练习，前 3 个附材料</strong></summary>

| 想试的事 | 会得到什么 |
| --- | --- |
| [两期公告变成一页周报](examples.md#brief) | 3 项变化与 1 项待核实 |
| [同名照片怎么分，哪些先别动？](examples.md#files) | 12 张照片的改名预览表 |
| [三小时能学完哪门 AI 课？](examples.md#course) | 3 门课的来源与时间表 |
| [从邮件中找出真正等我回复的人](examples.md#inbox) | 待回复清单与两句话草稿 |
| [找一个双方都能参加的会议时间](examples.md#calendar) | 双方当地时间和空档缺口 |
| [按对应版本起草客服回复](examples.md#support) | 带版本依据的回复草稿 |
| [把多份资料做成三页演示](examples.md#pitch) | 三页演示与逐页来源 |
| [查清两晚住宿到底差多少钱](examples.md#trip) | 含税费与取消条件的对比表 |

</details>

[看所有用法](examples.md) · [下载三个任务包](https://github.com/crazycodeboy/awesome-agent/releases/latest/download/awesome-agent-kits.zip) · [案例包说明](kits/README.md)

<a id="offline"></a>

## <img src="assets/icons/star.svg" width="26" height="26" alt=""> 下一期追什么？

[把你的问题写在这里](https://github.com/crazycodeboy/awesome-agent/issues/new?template=question.md)。写下你看到的最后一条运行记录。记得抹去地址、姓名和账号。

[离线手册](https://github.com/crazycodeboy/awesome-agent/releases/latest/download/awesome-agent.html) · [每期更新可以用 Watch → Custom → Releases 订阅](https://github.com/crazycodeboy/awesome-agent/releases)

[@crazycodeboy](https://github.com/crazycodeboy) · [选 AI 工具](https://github.com/crazycodeboy/awesome-ai) · [试办公技能](https://github.com/crazycodeboy/awesome-skill)

2026-12-13 · [投稿](CONTRIBUTING.md) · [MIT](LICENSE) · [图标来源](assets/icons/NOTICE.md)
