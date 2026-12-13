<h1 align="center"><img src="assets/banner.en.png" width="100%" alt="Awesome Agent · AI Agent Weekly"></h1>

<p align="center"><a href="https://awesome.re"><img src="assets/icons/awesome.svg" alt="Awesome"></a> &nbsp; <a href="https://github.com/crazycodeboy/awesome-agent/releases/latest/download/awesome-agent.html"><img src="assets/icons/download.svg" alt="Offline HTML"></a> &nbsp; <a href="https://github.com/crazycodeboy"><img src="assets/icons/author.svg" alt="Follow crazycodeboy on GitHub"></a> &nbsp; <a href="README.md">简体中文</a></p>

<p align="center"><a href="field/receipt/README.en.md">Test</a> · <a href="#agents">Agents</a> · <a href="weekly/001.en.md">Weekly</a> · <a href="updates.en.md">News</a> · <a href="answers.en.md">Q&A</a></p>

## <img src="assets/icons/bullseye.svg" width="26" height="26" alt=""> No briefing in your inbox? Before you retry…

I ran Claude Code three times. First I provided a sales log and an inbox. Then I left out the log. Finally I left out the inbox. **All three commands exited normally. Only the first report arrived.**

| Local run | Assistant response | Inbox |
| --- | --- | --- |
| [Control](field/receipt/normal.json) | Last 51, total 86 | Identical text |
| [No file](field/receipt/missing-file.json) | File unreadable | Delivery skipped |
| [No inbox](field/receipt/missing-inbox.json) | Last 88, total 123 | Write failed |

First check whether the job started. I asked for the last row. **If it’s missing, check whether the read failed or the reply omitted it. If the row and sum match, check delivery.**

**[Three runs with receipts](field/receipt/README.en.md)** · [Compare the three receipts](https://github.com/crazycodeboy/awesome-agent/releases/latest/download/awesome-agent.html)

> Two deliberate faults and a control, all on an awake PC. A script handled the timer and local delivery. Claude Code only read files. I didn’t message a group or test shutdown or vendor schedulers.

<a id="agents"></a>

## <img src="assets/icons/rocket.svg" width="26" height="26" alt=""> Which assistant for tomorrow morning?

**The WorkBuddy cloud job can’t see the file on your desktop.** Leaving the laptop on won’t help. A local job needs both computer and client running. For public pages, the cloud works with the laptop off, but can’t push the result directly to WeCom.

**[#001 · Can I shut down?](weekly/001.en.md)** · [Try the CSV](weekly/001.en.md#dry-run) · [Weekly archive](weekly/README.en.md)

The power requirements come from product documentation. The experiment above used a local inbox.

<details>
<summary><strong>Explore 15 listings by task</strong></summary>

| Task | Start here |
| --- | --- |
| A brief every morning | [WorkBuddy](agents.en.md#workbuddy) · [Claude (Cowork)](agents.en.md#claude) |
| Slides a colleague will edit | [Kimi Agent](agents.en.md#kimi) · [WPS Lingxi Pro](agents.en.md#wps) · [Manus](agents.en.md#manus) |
| Mail before a meeting or team notes | [Claude Duet](agents.en.md#duet) · [Notion Agent](agents.en.md#notion) |
| Compare policies across hotels | [ChatGPT Deep Research](agents.en.md#research) · [Gemini Deep Research](agents.en.md#gemini) |
| Which Coze site was it? | [TRAE Lite (Coze China)](agents.en.md#trae) · [Coze Global](agents.en.md#coze) |
| Read files from a terminal | [Claude Code](agents.en.md#claudecode) · [Codex CLI](agents.en.md#codex) |
| Host a personal or research assistant | [OpenClaw](agents.en.md#openclaw) · [DeerFlow](agents.en.md#deerflow) |

</details>

[Access, costs and regions](agents.en.md) · [Builder resources](agents.en.md#build) · [The run finished. Where is the message?](answers.en.md#delivered)

## <img src="assets/icons/sparkles.svg" width="26" height="26" alt=""> Two things I’d check this week

- **Dec 11**　[Coze in China has a new address. What should you change?](updates.en.md#bookmark)
  Update the personal bookmark and find one old draft. Leave deployed endpoints alone.

- **Dec 10**　[Claude Duet dropped the waitlist. Does it need your inbox?](updates.en.md#duet-launch)
  Check region and connected accounts first. I wouldn’t connect work email for public headlines.

<details>
<summary><strong>Two more WorkBuddy changes</strong></summary>

- **Dec 10**　[A WorkBuddy fix for tasks that ran on a locked PC](updates.en.md#lock)
- **Dec 9**　[Ask a side question in WorkBuddy without losing the draft](updates.en.md#aside)

</details>

<a id="tasks"></a>
<a id="group-trip"></a>
<a id="group-inbox"></a>
<a id="group-brief"></a>
<a id="group-course"></a>

## <img src="assets/icons/open_book.svg" width="26" height="26" alt=""> Last time I changed the input method

**Both assistants found all three changes in pasted text. Then I put the notices in a folder.**

Claude Code’s table needed two lines removed before import. Codex CLI failed to read the sources twice on this Windows machine. I’d ask for one quote per file before trusting the draft.

[Five outputs](comparison.en.md) · [Try the inputs](kits/weekly/paste.en.txt)

<details>
<summary><strong>Eight exercises, the first three with practice files</strong></summary>

| Exercise | What to expect |
| --- | --- |
| [Make a weekly digest from two snapshots](examples.en.md#brief) | 3 changes and 1 unresolved event |
| [Resolve photo name collisions](examples.en.md#files) | A 12-photo rename preview |
| [Which AI course fits three hours?](examples.en.md#course) | A sourced three-course shortlist |
| [Find who actually needs my reply](examples.en.md#inbox) | Reply queue and drafts |
| [Find a meeting slot across time zones](examples.en.md#calendar) | Local times and shortfalls |
| [Draft a version-specific support reply](examples.en.md#support) | Version-specific reply |
| [Turn source files into three slides](examples.en.md#pitch) | Three slides with citations |
| [Check the full price of two nights](examples.en.md#trip) | Cost and cancellation table |

</details>

[All workflows](examples.en.md) · [Get all three kits](https://github.com/crazycodeboy/awesome-agent/releases/latest/download/awesome-agent-kits.zip) · [Kit guide](kits/README.md#english)

<a id="offline"></a>

## <img src="assets/icons/star.svg" width="26" height="26" alt=""> What should I try next?

[Ask a question](https://github.com/crazycodeboy/awesome-agent/issues/new?template=question.md). Share the last status you saw. Remove addresses, names and account details.

[Offline guide](https://github.com/crazycodeboy/awesome-agent/releases/latest/download/awesome-agent.html) (select English at the top) · [Choose Watch → Custom → Releases for new editions](https://github.com/crazycodeboy/awesome-agent/releases)

[@crazycodeboy](https://github.com/crazycodeboy) · [AI tools](https://github.com/crazycodeboy/awesome-ai/blob/main/README.en.md) · [Reusable skills](https://github.com/crazycodeboy/awesome-skill/blob/main/README.en.md)

2026-12-13 · [Contribute](CONTRIBUTING.md) · [MIT](LICENSE) · [Icon credits](assets/icons/NOTICE.md)
