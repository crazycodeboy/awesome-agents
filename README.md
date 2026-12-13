<h1 align="center"><img src="assets/cover.webp" width="100%" alt="Awesome Agent · AI 智能体发现周刊"></h1>

<p align="center"><a href="https://awesome.re"><img src="assets/icons/awesome.svg" alt="Awesome"></a> &nbsp; <a href="https://github.com/crazycodeboy/awesome-agent/releases/latest/download/awesome-agent.html"><img src="assets/icons/download.svg" alt="Offline HTML"></a> &nbsp; <a href="https://github.com/crazycodeboy"><img src="assets/icons/author.svg" alt="Follow crazycodeboy on GitHub"></a></p>

<p align="center"><strong>发现值得用的 AI 智能体</strong>　<a href="README.en.md">English</a></p>

<p align="center"><a href="weekly/001.md">周刊</a> · <a href="#agents">找 Agent</a> · <a href="updates.md">新功能</a> · <a href="#tasks">用法</a> · <a href="answers.md">问答</a></p>

[![关了电脑，明早 8 点的简报还会来吗？](assets/issue-001.svg)](weekly/001.md)

**表在桌面上，电脑开一整夜也没用。** WorkBuddy 云端任务读不到本机文件。换成本地任务，电脑和客户端都得开着。只查公开网页可以关机，但云端任务没法直接把简报推到企业微信。

**[第 001 期 · 能关机吗？](weekly/001.md)** · [样表练习](weekly/001.md#dry-run) · [目录](weekly/README.md)

## <img src="assets/icons/sparkles.svg" width="26" height="26" alt=""> 本周还有这几件事

- **12/11**　[扣子改名了，哪些链接要换？](updates.md#bookmark)
- **12/10**　[Claude Duet 取消候补名单，值得接入邮箱吗？](updates.md#duet-launch)
- **12/10**　[WorkBuddy 修了一个锁屏后仍会运行的问题](updates.md#lock)
- **12/09**　[WorkBuddy 写方案时，怎么岔开问一句？](updates.md#aside)

<a id="agents"></a>

## <img src="assets/icons/rocket.svg" width="26" height="26" alt=""> 发现 Agent

**下周要交一份 PPT，我会先试一页。** 还在想讲什么，先用 Kimi 理提纲。图表得留给同事改，先让灵犀做最复杂的那页，导出来改个数字，看图能不能跟着变。 [看这两款怎么选](answers.md#slides)

点产品名，查用法、费用和地区限制。

| 手头的事 | 可以先看 |
| --- | --- |
| 想让它每天早上准时交一份简报 | [腾讯 WorkBuddy](agents.md#workbuddy) · [Claude (Cowork)](agents.md#claude) |
| 把材料做成三页演示，交给同事修改 | [Kimi Agent](agents.md#kimi) · [WPS 灵犀专业版](agents.md#wps) · [Manus](agents.md#manus) |
| 开会前翻邮件，或从团队页面找进展 | [Claude Duet](agents.md#duet) · [Notion Agent](agents.md#notion) |
| 查几家酒店的细则，做成一份对比 | [ChatGPT Deep Research](agents.md#research) · [Gemini Deep Research](agents.md#gemini) |
| 找回扣子旧工作区，核对国内和国际入口 | [TRAE 轻量版（原扣子）](agents.md#trae) · [Coze 国际版](agents.md#coze) |
| 习惯在终端里批量读文件 | [Claude Code](agents.md#claudecode) · [Codex CLI](agents.md#codex) |
| 自己部署，接到聊天工具或研究环境 | [OpenClaw](agents.md#openclaw) · [DeerFlow](agents.md#deerflow) |

**[浏览全部 15 个条目](agents.md)** · [搭建工具与开发参考](agents.md#build)

## <img src="assets/icons/bullseye.svg" width="26" height="26" alt=""> 选型答疑和入门

- [三页汇报，Kimi 和 WPS 灵犀怎么选？](answers.md#slides)
- [查两家酒店的价格，值得开深度研究吗？](answers.md#research-pick)
- [做一期周报，Agent、Skill 和连接器各管哪件事？](answers.md#three-parts)
- [记得我的格式，为什么还会用错上周的数字？](answers.md#memory)
- [任务显示完成，为什么群里没有早报？](answers.md#delivered)

[把你的问题写在这里](https://github.com/crazycodeboy/awesome-agent/issues/new?template=question.md)。说说手头有什么、想交出什么、卡在哪一步。

<a id="tasks"></a>
<a id="group-trip"></a>
<a id="group-inbox"></a>
<a id="group-brief"></a>
<a id="group-course"></a>

## <img src="assets/icons/open_book.svg" width="26" height="26" alt=""> 使用手记

**三份模拟公告，两款助手都找出了三处变化。换成读文件，麻烦来了。**

Claude Code 交回的表格要删掉首尾两行才能导入。Codex CLI 在这台 Windows 电脑上两次没读到原文。再遇到一堆附件，我会先让助手从每份文件里各摘一句。少读一份，当场就能发现。

[看五份原始回答和测试条件](comparison.md) · [复制同一份模拟材料](kits/weekly/paste.txt)

<details>
<summary><strong>展开 8 种日常用法，前 3 项有练习文件</strong></summary>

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

**[看所有用法](examples.md)** · [下载三个任务包](https://github.com/crazycodeboy/awesome-agent/releases/latest/download/awesome-agent-kits.zip) · [案例包说明](kits/README.md)

<a id="offline"></a>

## <img src="assets/icons/star.svg" width="26" height="26" alt=""> 把这一期带走

**[离线手册](https://github.com/crazycodeboy/awesome-agent/releases/latest/download/awesome-agent.html)**　保存 HTML，浏览器打开就能读本期、筛选助手、复制练习，还能核对周报表格。查原文或使用在线助手时再联网。

[![AI 智能体发现周刊](assets/preview-zh.png)](https://github.com/crazycodeboy/awesome-agent/releases/latest/download/awesome-agent.html)

点 Star 收藏这份目录。想收到新版本通知，在 Watch 里选 Custom → Releases。

[@crazycodeboy](https://github.com/crazycodeboy) · [推荐一个 Agent](https://github.com/crazycodeboy/awesome-agent/issues/new/choose) · [找 AI 工具](https://github.com/crazycodeboy/awesome-ai) · [找现成技能](https://github.com/crazycodeboy/awesome-skill)

<details>
<summary><strong>关于取舍和实测</strong></summary>

我会优先写那些足以改变一次选择、一个设置或一笔订阅的变化。产品资料来自官方说明。关机安排没有做实机验证。动手记录只覆盖两款终端工具和一组中文模拟公告。国际版 Coze 只列出入口，方便跟国内版区分。

</details>

2026-12-13 · [Contributing](CONTRIBUTING.md) · [MIT](LICENSE) · [图标来源](assets/icons/NOTICE.md)
