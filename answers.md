# 选型答疑与入门

[首页](README.md) · [本期](weekly/001.md) · [找 Agent](agents.md) · [动态](updates.md) · [English](answers.en.md)

这些问题由我选，建议也带着我的偏好。想对照自己用的版本，每篇末尾都有官方说明。

- [三页汇报，Kimi 和 WPS 灵犀怎么选？](#slides)
- [做一期周报，Agent、Skill 和连接器各管哪件事？](#three-parts)
- [记得我的格式，为什么还会用错上周的数字？](#memory)
- [任务显示完成，为什么群里没有早报？](#delivered)
- [查两家酒店的价格，值得开深度研究吗？](#research-pick)

<a id="slides"></a>

## 三页汇报，Kimi 和 WPS 灵犀怎么选？

手上只有几篇材料，连讲什么都没定，我会打开 Kimi，先要三行提纲，每行带一句原文。要是同事明天还要改图表，我会先用 WPS 灵犀专业版做最复杂的那一页，导出后请同事改一个数。

两家都能做演示。这一页比两套完整的样稿更能帮我做决定。数字一改，标签和图的比例能不能跟着变？如果得从头画，漂亮的样稿也省不了多少时间。

[Kimi Agent](agents.md#kimi) · [WPS 灵犀专业版](agents.md#wps) · [把多份资料做成三页演示](examples.md#pitch)

[Kimi 教程](https://www.kimi.com/academy/slides-intro) · [灵犀专业版](https://lingxi.wps.cn/official/docs)

<a id="three-parts"></a>

## 做一期周报，Agent、Skill 和连接器各管哪件事？

假设每周要交一页销售变化。能自己找两期材料、比对数字、写出初稿的助手叫 Agent。你规定“退货先扣掉，缺数就留空”，把这套做法写成支持的助手能反复调用的文件，就有了一个 Skill。连接器负责在你授权的范围里，替它去网盘找那两张表。

只做一次，把规则贴进对话，附上两份允许分享的副本就行。每周都得解释一遍退货怎么算，再把规则存成技能。只因为排版老出错就接整个网盘，解决不了问题。

[Claude (Cowork)](agents.md#claude) · [Notion Agent](agents.md#notion) · [两期公告变成一页周报](examples.md#brief)

[Agent Skills 规范](https://agentskills.io/home) · [Claude 的工具](https://support.claude.com/en/articles/16761823-claude-cowork-and-chat-are-one-claude)

<a id="memory"></a>

## 记得我的格式，为什么还会用错上周的数字？

“每期都按华东、华南分组”是一条长期偏好。“本周退货 37 件”只对某一期成立。助手能沿用旧习惯，也可能顺手把上周的例子带进新稿。

我会让它在数字后面写上来源页和统计截止日。用 Notion 时，直接把两期页面点给它。看见两列数字都引向同一页，就先停下来查。

[Notion Agent](agents.md#notion) · [两期公告变成一页周报](examples.md#brief)

[Notion 页面引用](https://www.notion.com/help/notion-agent)

<a id="delivered"></a>

## 任务显示完成，为什么群里没有早报？

以 OpenClaw 为例，定时任务可以把结果发到聊天，也可以只跑任务，不投递。先打开这次的运行记录，看看有没有正文，再核对投递方式和目标会话。

我会先给自己定一次“测试 08:00”，不读文件、不进群。收到了再加网页，最后再换目标会话。一次只改一处，哪步开始收不到就很清楚。

[OpenClaw](agents.md#openclaw)

[OpenClaw 自动化](https://docs.openclaw.ai/automation/cron-jobs)

<a id="research-pick"></a>

## 查两家酒店的价格，值得开深度研究吗？

只比较两个结算页，我会手动对着看。先把入住日期、人数和币种对齐，抄下含税总价和最后免费取消时间。很多差价到这里就解释清了。

真要查的是五家酒店各自的儿童、加床和取消政策，才值得让研究助手逐条找原文。下单前我还会回到自己页面看一遍。公开介绍页可能看不到会员价。

[ChatGPT Deep Research](agents.md#research) · [Gemini Deep Research](agents.md#gemini) · [查清两晚住宿到底差多少钱](examples.md#trip)

[ChatGPT 深度研究](https://help.openai.com/en/articles/10500283-deep-research-in-chatgpt) · [Gemini 研究](https://gemini.google/overview/deep-research/)

---

[把你的问题写在这里](https://github.com/crazycodeboy/awesome-agent/issues/new?template=question.md) · [首页](README.md)
