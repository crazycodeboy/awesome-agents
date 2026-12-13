# Choosing an agent and learning the basics

[Home](README.en.md) · [This issue](weekly/001.en.md) · [Agents](agents.en.md) · [Updates](updates.en.md) · [简体中文](answers.md)

I picked these questions and explain how I’d decide. Each answer links to the documentation so you can check your own setup.

- [Kimi or WPS Lingxi for three slides?](#slides)
- [What do an agent, a skill and a connector each do?](#three-parts)
- [It remembers my format. Why are the figures stale?](#memory)
- [The run finished. Where is the message?](#delivered)
- [Do two hotel prices warrant deep research?](#research-pick)

<a id="slides"></a>

## Kimi or WPS Lingxi for three slides?

With a pile of notes and no story yet, I’d ask Kimi for three lines, each with a supporting quote. If a colleague will update the charts tomorrow, I’d start with the hardest slide in WPS Lingxi Pro, export it and ask them to change one number.

Both can make slides. One slide tells me more than two finished decks. Do the label and scale follow the edited value? A chart that has to be redrawn saves little time.

[Kimi Agent](agents.en.md#kimi) · [WPS Lingxi Pro](agents.en.md#wps) · [Turn source files into three slides](examples.en.md#pitch)

[Kimi slides](https://www.kimi.com/academy/slides-intro) · [Lingxi Pro](https://lingxi.wps.cn/official/docs)

<a id="three-parts"></a>

## What do an agent, a skill and a connector each do?

Imagine a weekly sales report. An agent can locate both sheets, compare figures and draft the page. A skill can package instructions such as “subtract returns and leave gaps blank” for an assistant that supports it. A connector lets it reach your drive within the permissions you grant.

For a one-off, paste the rules and attach two approved copies. If you keep explaining returns every week, save the procedure as a skill. Drive access won’t fix the formatting.

[Claude (Cowork)](agents.en.md#claude) · [Notion Agent](agents.en.md#notion) · [Make a weekly digest from two snapshots](examples.en.md#brief)

[Agent Skills](https://agentskills.io/home) · [Claude tools](https://support.claude.com/en/articles/16761823-claude-cowork-and-chat-are-one-claude)

<a id="memory"></a>

## It remembers my format. Why are the figures stale?

“Group the report by region” is a standing preference. “37 returns this week” belongs to one reporting period. An assistant can carry over last week’s example along with your favorite layout.

I’d ask for a source page and cutoff date beside each figure. In Notion, mention both dated pages. If both columns point to the same page, look there first.

[Notion Agent](agents.en.md#notion) · [Make a weekly digest from two snapshots](examples.en.md#brief)

[Mention pages in Notion](https://www.notion.com/help/notion-agent)

<a id="delivered"></a>

## The run finished. Where is the message?

In OpenClaw a scheduled job can send its output to a chat or run without any delivery. Look for the actual text in the run log. Then check the delivery mode and destination.

I’d start with a one-off “test 08:00” to myself. No files or group chat. Add the webpage after the message arrives, then change the destination. That pinpoints the step where delivery stops.

[OpenClaw](agents.en.md#openclaw)

[OpenClaw automations](https://docs.openclaw.ai/automation/cron-jobs)

<a id="research-pick"></a>

## Do two hotel prices warrant deep research?

For two checkout pages, I’d compare them by hand. Match dates, guest count and currency. Write down the tax-inclusive total and the last moment for free cancellation. That can explain most of the gap.

For five properties with different policies on children, extra beds and cancellation, I’d have a research agent find the original terms. Check your own checkout page before paying. Public pages can miss member rates.

[ChatGPT Deep Research](agents.en.md#research) · [Gemini Deep Research](agents.en.md#gemini) · [Check the full price of two nights](examples.en.md#trip)

[ChatGPT Deep Research](https://help.openai.com/en/articles/10500283-deep-research-in-chatgpt) · [Gemini research](https://gemini.google/overview/deep-research/)

---

[Ask a question](https://github.com/crazycodeboy/awesome-agent/issues/new?template=question.md) · [Home](README.en.md)
