<h1 align="center"><img src="assets/cover.webp" width="100%" alt="Awesome Agent · 智能体任务单"></h1>

<p align="center"><a href="https://awesome.re"><img src="assets/icons/awesome.svg" alt="Awesome"></a> &nbsp; <a href="https://github.com/crazycodeboy/awesome-agent/releases/latest/download/awesome-agent.html"><img src="assets/icons/download.svg" alt="Offline · HTML"></a> &nbsp; <a href="https://github.com/crazycodeboy"><img src="assets/icons/author.svg" alt="Follow crazycodeboy on GitHub"></a></p>

<p align="center"><strong>让智能体跑腿，先说好在哪停。</strong></p>

<p align="center"><a href="#tasks"><strong>选任务</strong></a> &nbsp;·&nbsp; <a href="https://github.com/crazycodeboy/awesome-agent/releases/latest/download/awesome-agent.html">离线版</a> &nbsp;·&nbsp; <a href="examples.md">8 个示例</a> &nbsp;·&nbsp; <a href="README.en.md">English</a></p>

## <img src="assets/icons/bullseye.svg" width="26" height="26" alt=""> 每晚便宜 40 元，住两晚反而更贵？

如果智能体只按每晚房价排序，它可能替你选错。试试这笔账。

```text
住两晚，以下均含税。
甲每晚 380 元，
另收清洁费 100 元一次。
乙每晚 420 元，无加收。
只比较总价，不预订。
```

<details>
<summary><strong>算清总价，再看智能体应该停在哪一步</strong></summary>

**乙便宜 20 元。** 甲是 380 × 2 + 100 = 860 元。乙是 420 × 2 = 840 元。

**到此停下。** 取消条款未知。把价格和待核实项交给你，不联系房东、锁房或付款。

[复制完整的住宿比较任务单](examples.md#trip)

</details>

<a id="tasks"></a>

## <img src="assets/icons/rocket.svg" width="26" height="26" alt=""> 按场景选任务单

8 份可复制的任务单，15 个产品与平台。每份都写清能看什么、交什么、在哪一步停。

[生活](#group-trip) · [办公](#group-inbox) · [创作](#group-brief) · [学习](#group-course) · [离线版](#offline)

> 先用虚构资料演练。文字约定无法代替权限控制，请在实际产品中单独设置读写权限。

<a id="group-trip"></a>

### 生活

| 点开任务单 | 交付到哪一步 |
| --- | --- |
| [订房前比较总价](examples.md#trip) | 比较完成就停。不要登录、联系房东、锁房、提交订单或支付。 |
| [整理相册前先看改名清单](examples.md#files) | 只交付预览。不要移动、改名、覆盖、合并或删除任何文件。 |

<a id="group-inbox"></a>

### 办公

| 点开任务单 | 交付到哪一步 |
| --- | --- |
| [把邮件分成待办和待问](examples.md#inbox) | 停在本次对话。不要在邮箱里建草稿、标记已读、归档、转发或发送。 |
| [跨时区找会议空档](examples.md#calendar) | 只列候选，不占用日历、不发邀请、不联系参会人。 |
| [用帮助中心起草客服答复](examples.md#support) | 在对话中给草稿。不要回复客户、关闭工单、改账户或作出承诺。 |

<a id="group-brief"></a>

### 创作

| 点开任务单 | 交付到哪一步 |
| --- | --- |
| [做一期有出处的周报](examples.md#brief) | 本次只生成一期草稿。不要订阅、创建定时任务、发送或发布。 |
| [用多份资料准备分享会](examples.md#pitch) | 只返回文本提纲。不要把材料上传到第三方、创建共享链接或公开发布。 |

<a id="group-course"></a>

### 学习

| 点开任务单 | 交付到哪一步 |
| --- | --- |
| [筛选适合新手的课程](examples.md#course) | 停在候选清单。不要注册、填写个人信息、领取试用或付费。 |

## <img src="assets/icons/open_book.svg" width="26" height="26" alt=""> 选产品，还是自己搭？

偶尔用一次，先看现成助手。团队需要反复执行的流程，再比较搭建工具和部署要求。

<details>
<summary><strong>直接使用的助手 · 6</strong></summary>

| 入口 | 适用情况与注意事项 |
| --- | --- |
| [ChatGPT Deep Research](https://help.openai.com/en/articles/10500283-deep-research-in-chatgpt) | 直接用。限定网站与文件，生成带来源的调研。 |
| [Gemini Deep Research](https://gemini.google/overview/deep-research/) | 直接用。需要把网络资料与自选文件放在一起研究。 |
| [Manus](https://manus.im/) | 直接用。把收集的资料组织成一份演示初稿。 |
| [Claude](https://claude.com/product/cowork) | 直接用。仅选一份工作副本，先索取整理方案。 |
| [Notion Agents](https://www.notion.com/product/agents) | 工作区。根据指定的团队资料准备周期性小结。 |
| [Coze](https://www.coze.com/) | 办公助手。先用公开材料试做提纲与演示。 |

</details>

<details>
<summary><strong>搭建团队流程 · 4</strong></summary>

| 入口 | 适用情况与注意事项 |
| --- | --- |
| [Zapier Agents](https://zapier.com/agents) | 可视化搭建。连接多个应用时，逐项检查允许执行的动作。 |
| [Make AI Agents](https://www.make.com/ai-agents) | 可视化搭建。让智能体参与现有流程，单独检查每个分支。 |
| [Microsoft Copilot Studio](https://learn.microsoft.com/en-us/microsoft-copilot-studio/fundamentals-what-is-copilot-studio) | 团队搭建。已有微软工作区，想接入知识与工具。 |
| [Salesforce Agentforce](https://www.salesforce.com/agentforce/) | 业务系统。适合已在 Salesforce 管理服务流程的团队。 |

</details>

<details>
<summary><strong>部署项目与开发参考 · 5</strong></summary>

| 入口 | 适用情况与注意事项 |
| --- | --- |
| [Dify](https://github.com/langgenius/dify) | 可部署。为自己的资料库搭建检索和回答流程。 |
| [Flowise](https://github.com/FlowiseAI/Flowise) | 可部署。用可视化组件比较不同流程的输出。 |
| [n8n](https://github.com/n8n-io/n8n) | 可部署。组合定时触发、数据转换和人工复核。 |
| [Coze Studio](https://github.com/coze-dev/coze-studio) | 可部署。团队自己调试工作流与智能体，需要维护环境。 |
| [LangGraph interrupts](https://reference.langchain.com/python/langgraph/types/interrupt) | 开发者参考。把等待人工输入写入流程，另测重复执行。 |

</details>

<a id="offline"></a>

## <img src="assets/icons/sparkles.svg" width="26" height="26" alt=""> 智能体任务单

[下载离线版 · HTML](https://github.com/crazycodeboy/awesome-agent/releases/latest/download/awesome-agent.html)

保存 HTML 后用浏览器打开，即可搜索、填入示例、切换语言、复制指令。页面在本地组合文字，不调用模型。打开外部链接需要联网。向助手粘贴内容前，请先移除隐私信息。

[![智能体任务单](assets/preview-zh.png)](https://github.com/crazycodeboy/awesome-agent/releases/latest/download/awesome-agent.html)

## <img src="assets/icons/star.svg" width="26" height="26" alt=""> 值得下次再用吗？

点 Star 收藏这些任务单，下次委托智能体前检查它能看到什么、必须在哪一步停。 关注 [@crazycodeboy](https://github.com/crazycodeboy)，可以看到这个系列的新案例。

**同系列**　[选 AI 工具](https://github.com/crazycodeboy/awesome-ai) · [复用技能](https://github.com/crazycodeboy/awesome-skill)

有让 AI 答错的好例子？[提交一道题](https://github.com/crazycodeboy/awesome-agent/issues/new/choose)，带上脱敏输入、期望结果和判断依据。

<details>
<summary><strong>收录标准和核对范围 · 2026-12-13</strong></summary>

每项都要有具体任务、可追溯的来源和能核对的结果。题目是虚构的教学示例，答案由本项目编写。已核对链接或源文件，没有逐一实测全部产品。地区、账号、费用和功能限制请以各服务为准。

</details>

[Contributing](CONTRIBUTING.md) · [MIT](LICENSE) · [图标来源](assets/icons/NOTICE.md)
