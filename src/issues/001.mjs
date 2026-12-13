// One issue per module. Source labels, headlines and prose are paired Chinese / English.
const urls={
  "wb": "https://www.codebuddy.cn/docs/workbuddy/Changelog",
  "timer": "https://www.codebuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Automation-Guide",
  "cc": "https://support.claude.com/en/articles/16761823-claude-cowork-and-chat-are-one-claude",
  "duet": "https://claude.com/resources/articles/claude-duet-waitlist-lifted",
  "regional": "https://www.anthropic.com/legal/supported-regions",
  "cncoze": "https://docs.coze.cn/coze-brand-upgrade-for-personal"
}
const timer=['WorkBuddy 自动化','WorkBuddy schedules',urls.timer]
const unified=['Claude 定时任务','Claude schedules',urls.cc]
const schedule=['Claude 排程说明','Claude scheduling guide','https://support.claude.com/en/articles/13854387-schedule-recurring-tasks-in-claude-cowork']
const log=['腾讯更新日志','WorkBuddy release notes',urls.wb]
const change=['个人版更名公告','Mainland rebrand notice',urls.cncoze]
const regions=['支持地区','Supported regions',urls.regional]
const issue={
 lines:[['关机后，早上 8 点的简报还会来吗？','WorkBuddy × Claude　四种设置，今晚怎么选 →'],['Laptop off. Will my 8 am brief arrive?','Four setups in WorkBuddy and Claude →']],
 number:'001', start:'2026-12-07', end:'2026-12-13',
 deck:['**表在桌面上，电脑开一整夜也没用。** WorkBuddy 云端任务读不到本机文件。换成本地任务，电脑和客户端都得开着。只查公开网页可以关机，但云端任务没法直接把简报推到企业微信。','**Leaving the laptop on all night won’t help.** A WorkBuddy cloud job can’t read your desktop files. A local job needs both computer and client running. For public pages, the cloud works with the laptop off, but can’t push the result directly to WeCom.'],
 diaryTitle:['**三份模拟公告，两款助手都找出了三处变化。换成读文件，麻烦来了。**','**Both assistants found all three changes in pasted text. Then I put the notices in a folder.**'],
 diaryTeaser:['Claude Code 交回的表格要删掉首尾两行才能导入。Codex CLI 在这台 Windows 电脑上两次没读到原文。再遇到一堆附件，我会先让助手从每份文件里各摘一句。少读一份，当场就能发现。','Claude Code’s table needed two lines removed before import. Codex CLI failed to read the sources twice on this Windows machine. I’d ask for one quote per file before trusting the draft.'],
 lead:{
  cta:['能关机吗？','Can I shut down?'],
  tryLink:['样表练习','Try the CSV'],
  id:'power', kind:['本周头条','Cover story'],
  title:['关了电脑，明早 8 点的简报还会来吗？','Will my 8 am brief arrive if my laptop is off?'],
  short:['关机后，简报还能来吗？','An 8 am brief with the laptop off'],
  intro:['周日晚上，你想让 WorkBuddy 明早读完桌面上的“本周销售.xlsx”，把简报发到企业微信。选云端会卡在两处。它读不到桌面上的表，也不能直接推送到企业微信。','On Sunday night you ask WorkBuddy to read Sales.xlsx from your desktop and send a morning brief to WeCom. A cloud job hits two snags. It can’t read the file or deliver directly to WeCom.'],
  rows:[
   [['任务设置','What the job needs'],['今晚可以关机吗？','Can I shut down?']],
   [['WorkBuddy 云端 · 公开网页','WorkBuddy cloud · public pages'],['可以。先试试网页能否打开。结果在任务里查。','Yes. Check page access first. Look in the task for results. No direct WeCom push.']],
   [['WorkBuddy 云端 · 桌面表格','WorkBuddy cloud · desktop file'],['开着也读不到。云端任务不能直接读本机路径。','Power makes no difference. The job cannot read a local path.']],
   [['WorkBuddy 本地 · 桌面表格','WorkBuddy local · desktop file'],['别关。电脑和客户端都要运行，碰到确认请求还得有人处理。','Keep the computer and client running. Approval prompts can still pause the job.']],
   [['Claude · 定时任务','Claude · scheduled task'],['纯云端任务可以。选了本机文件夹，电脑须保持唤醒，Claude Desktop 也得开着。','Yes for cloud-only work. For a local folder, keep the computer awake with Claude Desktop open.']]
  ],
  take:['我会先在本机试一次。把下面的练习表放进空文件夹，自己改掉最后一行的销量 37，定在下班前五分钟跑。别告诉它你改成了几，看看它读回来的数对不对。','Try a local run five minutes before leaving. Save the sample in an empty folder and change the last quantity from 37 to a number of your choice. Keep that number out of the prompt and check the returned row.'],
  sample:['日期,门店,销量\n2026-12-10,东门店,24\n2026-12-11,西门店,52\n2026-12-12,南门店,37\n','date,store,units\n2026-12-10,East,24\n2026-12-11,West,52\n2026-12-12,South,37\n'],
  filename:'sales-001',
  practiceTitle:['第一次定时，别等到明早','Run it once before leaving'],
  practiceLink:['打开模拟销售表','Open the sample sales sheet'],
  practiceNote:['在 WorkBuddy 里打开“定时任务”，点“新建”，确认是本地任务。在“选择分组”里指定练习目录，重复选“单次”，贴上指令。到点先看运行记录。要收在企业微信里，再检查推送开关、长连接机器人，以及你有没有给它发过一条消息。','In WorkBuddy, open Scheduled Tasks and create a local task. Choose the practice folder under the group setting, set it to run once and paste the prompt. Check the run log first. For WeCom, verify the push switch and the persistent bot connection. Send the bot a message before expecting a reply.'],
  related:'delivered',
  exercise:['只读我指定的 CSV 练习文件。请写出文件名、表头和最后一条记录的原文。读不到就说卡在哪一步。结果只返回给我。','Read only the specified practice CSV. Give me the file name, header and final record verbatim. If you cannot read it, tell me where you got stuck. Return the result only to me.'],
  evidence:['按官方说明整理，未做关机实测。表格里的 37 是练习数据。','Based on provider documentation. No shutdown trial was run. The value 37 is a practice example.'],
  sources:[timer,unified,schedule],agents:['workbuddy','claude']
 },
 news:[
  {
   id:'bookmark', date:'2026-12-11', kind:['入口变更','New address'],product:'TRAE',
   title:['扣子改名了，哪些链接要换？','Coze in China has a new address. What should you change?'],
   short:['扣子换了网址','New address for Coze China'],
   fact:['国内个人版扣子改名为 TRAE 轻量版。原 coze.cn 对应 lite.trae.cn，原 code.coze.cn 对应 code-lite.trae.cn。到 2027 年 1 月 7 日，访问旧网址会自动跳转。首次访问新站要重新登录。','The mainland personal edition of Coze is now TRAE Lite. coze.cn moves to lite.trae.cn and code.coze.cn moves to code-lite.trae.cn. The redirect window runs through January 7, 2027. Sign in again on your first visit.'],
   take:['我会先改收藏夹，打开一份旧稿核对账号。工作区数据和已获权益不变，已部署服务和现有 API 调用地址也不受这次更名影响。别在项目里批量替换域名。国际站 coze.com 另列。','I’d update bookmarks and open an old draft to check the account. The notice preserves workspaces, existing benefits, deployed service URLs and existing API addresses. Leave the project’s URLs alone. The international site is listed separately.'],
   sources:[change,['新站','New site','https://lite.trae.cn/'],['编程入口','Coding site','https://code-lite.trae.cn/'],['国际站','Global site','https://www.coze.com/']],agents:['trae','coze']
  },
  {
   id:'duet-launch',date:'2026-12-10', kind:['结束研究预览','Out of research preview'],product:'Claude Duet',
   title:['Claude Duet 取消候补名单，值得接入邮箱吗？','Claude Duet dropped the waitlist. Does it need your inbox?'],
   short:['Duet 值得接邮箱吗？','Should Duet see your inbox?'],
   fact:['Duet 能从邮件和日历里整理会前材料。它会沿用 Claude 已经连接的应用，第一次打开前，先查一遍连着哪个邮箱。Pro、Max、Ultra 和 Team 在公告范围内，企业版要另申请内测。能否使用取决于付费方案的账单地区。欧洲经济区、英国、瑞士暂未开放，中国大陆未列入官方支持地区。','Duet can use email and calendars to prepare meeting notes. It inherits apps already connected to Claude, so check which inbox is linked before opening it. Pro, Max, Ultra and Team are covered. Enterprise requires a private beta request. Eligibility follows the plan’s billing country. The EEA, UK and Switzerland are excluded. Mainland China is absent from the supported list.'],
   timing:['Team 用户这周还得看组织设置。符合条件的组织将于 12 月 17 日默认启用，所有者也可以提前打开或保持关闭。','Team members should check their organization settings this week. Duet turns on by default for eligible organizations on December 17 unless an owner opts out. Owners can also enable it early.'],
   take:['客户最后一封邮件答应了什么，下次碰面还缺哪份材料？如果每天都得来回翻，这值得试。只想每天读三条公开新闻，我会沿用现成的定时任务，省得把邮箱也交出去。','What did the client promise in the last email? Which attachment do you still need before the meeting? If you chase these details every day, I’d try Duet. For three public headlines a day I’d stick with a scheduler and leave email out of it.'],
   sources:[['Duet 公告','Duet announcement',urls.duet],['启用时间与已有连接','Access and connected apps','https://support.claude.com/en/articles/17631495-get-started-with-claude-duet'],regions],agents:['duet']
  },
  {
   id:'lock',date:'2026-12-10',kind:['5.13.1 灰度','5.13.1 staged rollout'],product:'WorkBuddy',
   title:['WorkBuddy 修了一个锁屏后仍会运行的问题','A WorkBuddy fix for tasks that ran on a locked PC'],
   short:['锁屏后任务还在跑','Tasks on a locked PC'],
   fact:['先前关掉“锁屏运行”，有些任务在锁屏后仍会执行。腾讯在 5.13.1 修复了这个问题，更新正在分批推送。','Tencent reports that scheduled tasks could still run while the computer was locked even with the corresponding setting disabled. The fix is rolling out in 5.13.1.'],
   take:['如果你靠这个开关划分工作时间，先看版本，再翻一次昨晚的运行记录。锁屏时电脑还开着，关机后本地任务就没有地方运行了。','If you rely on this switch, check your version and last night’s run history. A locked computer is still running. A powered-off one can’t run a local job.'],
   sources:[log,timer],agents:['workbuddy']
  },
  {
   id:'aside',date:'2026-12-09',kind:['5.13.0 灰度','5.13.0 staged rollout'],product:'WorkBuddy',
   title:['WorkBuddy 写方案时，怎么岔开问一句？','Ask a side question in WorkBuddy without losing the draft'],
   short:['长对话里岔开问一句','Side questions in WorkBuddy'],
   fact:['临时对话能继承主对话的上下文，也可以共享工作文件。入口随 5.13.0 分批开放。','Temporary conversations inherit the main thread’s context and can share working files. Access is rolling out with 5.13.0.'],
   take:['写月报时，正好可以岔出去问“这两张表的活跃用户口径差在哪儿”。要听一次不受原方案影响的意见，我会另开空白对话，只给必要材料。','While drafting a report, ask how two sheets define “active user” differently. For a fresh opinion on the proposal, I’d open a separate conversation and share only the essentials.'],
   sources:[log],agents:['workbuddy']
  }
 ],
 field:{
  id:'read-files',kind:['使用手记 · 两款终端工具','Field notes · two terminal clients'],
  title:['三份公告，粘贴进去和让它自己读，差在哪儿？','Three notices, pasted or read from disk. What changed?'],
  short:['粘贴与读文件的差别','Pasting vs reading files'],
  fact:['把三份虚构公告直接贴进去，Claude Code 和 Codex CLI 都找出了三处变化。新公告没提电影，两者也都把它留作“待核实”。换成从目录里读，Claude Code 给的 CSV 首尾多了两行代码框，Codex CLI 在这台 Windows 电脑上两次没能读取文件，分别遇到权限和进程启动问题。','With three fictional notices pasted in Chinese, Claude Code and Codex CLI found the three changes and left the missing film unconfirmed. Reading from disk, Claude Code wrapped the CSV in code fences. Two Codex CLI attempts failed here on Windows, one at permissions and one at process startup.'],
  take:['下次我会先要一份已读清单。“从每个文件里摘一句能查回去的原话，漏了哪份就列出来。”这比读完一篇周报再发现少了一份附件省事。这五次记录只说明这台机器上发生过什么。','Next time I’d ask for one quote from each file and a list of anything the assistant couldn’t read. It’s easier to spot a missing attachment now than after reviewing a whole report. These five runs describe one setup.'],
  sources:[],agents:['claudecode','codex'],task:'brief'
 }
}
export default issue
