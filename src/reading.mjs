import issue001 from './issues/001.mjs'

export const issues=[issue001]
const [current]=issues
export const faq=[
 {
  id:'slides',kind:['选型答疑','Choosing tools'],title:['三页汇报，Kimi 和 WPS 灵犀怎么选？','Kimi or WPS Lingxi for three slides?'],
  short:['三页 PPT 该用谁？','Kimi or WPS for slides?'],
  fact:['手上只有几篇材料，连讲什么都没定，我会打开 Kimi，先要三行提纲，每行带一句原文。要是同事明天还要改图表，我会先用 WPS 灵犀专业版做最复杂的那一页，导出后请同事改一个数。','With a pile of notes and no story yet, I’d ask Kimi for three lines, each with a supporting quote. If a colleague will update the charts tomorrow, I’d start with the hardest slide in WPS Lingxi Pro, export it and ask them to change one number.'],
  take:['两家都能做演示。这一页比两套完整的样稿更能帮我做决定。数字一改，标签和图的比例能不能跟着变？如果得从头画，漂亮的样稿也省不了多少时间。','Both can make slides. One slide tells me more than two finished decks. Do the label and scale follow the edited value? A chart that has to be redrawn saves little time.'],
  sources:[['Kimi 教程','Kimi slides','https://www.kimi.com/academy/slides-intro'],['灵犀专业版','Lingxi Pro','https://lingxi.wps.cn/official/docs']],agents:['kimi','wps'],task:'pitch'
 },
 {
  id:'three-parts',kind:['入门','Basics'],title:['做一期周报，Agent、Skill 和连接器各管哪件事？','What do an agent, a skill and a connector each do?'],
  short:['Agent、Skill 和连接器','Agent, skill, connector'],
  fact:['假设每周要交一页销售变化。能自己找两期材料、比对数字、写出初稿的助手叫 Agent。你规定“退货先扣掉，缺数就留空”，把这套做法写成支持的助手能反复调用的文件，就有了一个 Skill。连接器负责在你授权的范围里，替它去网盘找那两张表。','Imagine a weekly sales report. An agent can locate both sheets, compare figures and draft the page. A skill can package instructions such as “subtract returns and leave gaps blank” for an assistant that supports it. A connector lets it reach your drive within the permissions you grant.'],
  take:['只做一次，把规则贴进对话，附上两份允许分享的副本就行。每周都得解释一遍退货怎么算，再把规则存成技能。只因为排版老出错就接整个网盘，解决不了问题。','For a one-off, paste the rules and attach two approved copies. If you keep explaining returns every week, save the procedure as a skill. Drive access won’t fix the formatting.'],
  sources:[['Agent Skills 规范','Agent Skills','https://agentskills.io/home'],['Claude 的工具','Claude tools','https://support.claude.com/en/articles/16761823-claude-cowork-and-chat-are-one-claude']],agents:['claude','notion'],task:'brief'
 },
 {
  id:'memory',kind:['入门','Basics'],title:['记得我的格式，为什么还会用错上周的数字？','It remembers my format. Why are the figures stale?'],
  short:['记忆与最新数据','Memory and stale data'],
  fact:['“每期都按华东、华南分组”是一条长期偏好。“本周退货 37 件”只对某一期成立。助手能沿用旧习惯，也可能顺手把上周的例子带进新稿。','“Group the report by region” is a standing preference. “37 returns this week” belongs to one reporting period. An assistant can carry over last week’s example along with your favorite layout.'],
  take:['我会让它在数字后面写上来源页和统计截止日。用 Notion 时，直接把两期页面点给它。看见两列数字都引向同一页，就先停下来查。','I’d ask for a source page and cutoff date beside each figure. In Notion, mention both dated pages. If both columns point to the same page, look there first.'],
  sources:[['Notion 页面引用','Mention pages in Notion','https://www.notion.com/help/notion-agent']],agents:['notion'],task:'brief'
 },
 {
  id:'delivered',kind:['选型答疑','Troubleshooting'],title:['任务显示完成，为什么群里没有早报？','The run finished. Where is the message?'],
  short:['完成了，消息去哪了？','A finished run, no message'],
  fact:['以 OpenClaw 为例，定时任务可以把结果发到聊天，也可以只跑任务，不投递。先打开这次的运行记录，看看有没有正文，再核对投递方式和目标会话。','In OpenClaw a scheduled job can send its output to a chat or run without any delivery. Look for the actual text in the run log. Then check the delivery mode and destination.'],
  take:['我会先给自己定一次“测试 08:00”，不读文件、不进群。收到了再加网页，最后再换目标会话。一次只改一处，哪步开始收不到就很清楚。','I’d start with a one-off “test 08:00” to myself. No files or group chat. Add the webpage after the message arrives, then change the destination. That pinpoints the step where delivery stops.'],
  sources:[['OpenClaw 自动化','OpenClaw automations','https://docs.openclaw.ai/automation/cron-jobs']],agents:['openclaw']
 },
 {
  id:'research-pick',kind:['选型答疑','Choosing tools'],title:['查两家酒店的价格，值得开深度研究吗？','Do two hotel prices warrant deep research?'],
  short:['何时值得开深度研究？','When is research worth it?'],
  fact:['只比较两个结算页，我会手动对着看。先把入住日期、人数和币种对齐，抄下含税总价和最后免费取消时间。很多差价到这里就解释清了。','For two checkout pages, I’d compare them by hand. Match dates, guest count and currency. Write down the tax-inclusive total and the last moment for free cancellation. That can explain most of the gap.'],
  take:['真要查的是五家酒店各自的儿童、加床和取消政策，才值得让研究助手逐条找原文。下单前我还会回到自己页面看一遍。公开介绍页可能看不到会员价。','For five properties with different policies on children, extra beds and cancellation, I’d have a research agent find the original terms. Check your own checkout page before paying. Public pages can miss member rates.'],
  sources:[['ChatGPT 深度研究','ChatGPT Deep Research','https://help.openai.com/en/articles/10500283-deep-research-in-chatgpt'],['Gemini 研究','Gemini research','https://gemini.google/overview/deep-research/']],agents:['research','gemini'],task:'trip'
 }
]
export const features=[current.lead,...current.news,current.field,...faq]
