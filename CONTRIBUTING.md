# 如何让别人也能复现 · Contributing

[首页](README.md) · [English](#english)

**提问或报更新**　说明你用的产品、地区和实际困惑。补充更新时，附上公告、日期、版本与开放范围。写明这次变化会让你改哪一个决定。请勿公开私人信息。

**推荐一个 Agent**　请写具体任务、官方入口、使用门槛和最重要的限制。披露利益关系。平台和开发库归到进阶区。优先补充已有条目的证据。

**分享一次实测**　给出日期、工具和版本、输入方式、权限、可公开的输入、输出样张、手动修改和复查方法。失败同样值得提交。说明哪些材料为模拟数据，哪些步骤实际运行过。避免私人记录、内部链接、密钥、推广和跟踪链接。

- 用[问题模板](https://github.com/crazycodeboy/awesome-agent/issues/new/choose)即可提交，不要求会编程。也欢迎直接修复失效链接。
- 单有产品文档时标“文档核对”。有执行记录时标“投稿者实测”。只有维护者实际复跑才写“复测”。不要根据不同环境下的一次尝试给产品排总名次。
- 每期在 src/issues 新建一份双语文件，在 src/reading.mjs 将它列到 issues 第一项。旧期号和文章 ID 保持不变。同步更新首页选题、目录核对日期与问答，核实链接和使用限制。每次重新生成后复查中英文首页与专题小图。
- 修改 catalog.json 中的中英文配对内容，保持已有 ID 可用。周报、相机清单和课程核查的原始材料存放在 kits。用下方首条命令核对现有副本，修改后再运行后两条命令。不要直接编辑生成的首页、选择指南和示例。
- 页面布局变更后，检查窄屏、中英文切换、复制失败回退和下载。同步更新 assets 中的两份预览。原始内容沿用本项目 MIT 许可，外部品牌与链接沿用各自条款。

<a id="english"></a>

## English

Use the [issue forms](https://github.com/crazycodeboy/awesome-agent/issues/new/choose) or send a pull request. For a nomination, include a task, official page, prerequisites, a limitation and any affiliation. Keep builders separate. Corrections are welcome.

For a run, include date, client and version, input mode, permissions, shareable inputs, actual output, manual fixes and a way to verify. Report failures. Identify synthetic material. Remove private data, secrets and tracking links. Label evidence as documentation, contributor run or maintainer reproduction. Avoid rankings from single runs.

To propose news, include the date, version, rollout scope, official announcement and a decision it changes. Add a bilingual module under src/issues and prepend it to issues in src/reading.mjs. Preserve old issue numbers and story IDs. Refresh the homepage, verification date and related answers. Inspect the cover strip in both languages after generating it.

Edit paired Chinese and English fields in catalog.json. Preserve IDs and keep sources under kits. Regenerate the homepages, directories and workflow guides with Node.js 22 or later. No dependency installation is needed. Check narrow layouts, both languages, clipboard fallback and downloads. Refresh both previews after layout changes.

Verify the checkout with the first command. After editing, run the last two commands. The tests also build the guide and compare the generated Markdown with the starting files.

~~~sh
node --test tests/verify.mjs

node src/build.mjs
node --test tests/verify.mjs
~~~

The offline file is generated in dist. The downloadable ZIP includes kits, the comparison in both languages, this guide and the license. Original contributions use the project MIT license. Linked projects retain their own terms.
