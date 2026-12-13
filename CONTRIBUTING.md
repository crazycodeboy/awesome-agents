# 改进这份手册 · Contributing

先说明你要做的事，再给出一组很小的虚构输入、一条能检查的结果和一个容易踩的坑。更正失效链接只需指出位置和新的官方来源。请披露与推荐项目的关系，勿提交推广或追踪链接。

Start with a job to be done. Supply a small fictional input, a checkable outcome and a plausible mistake. A link fix only needs the old location and an authoritative replacement. Disclose affiliations and omit promotional or tracking links.

## 编辑与检查 · Editing and checks

- Edit `catalog.json`. Bilingual pairs are ordered Chinese, then English. Keep IDs stable so existing links continue to work.
- Use first-party documentation or source files. Describe when a resource fits. Check the source before changing the review date.
- Run `node src/build.mjs` with Node.js 22 or later. No package install is required. The script regenerates both READMEs, both example guides and the offline HTML in `dist/`.
- Open the HTML with networking off. Try search, sample input, language switching and copying on wide and narrow screens. Refresh the screenshots in `assets/` for visible changes.
- Review generated changes before submitting. Include no private data. The MIT license applies to original material here. Linked projects retain their own terms.
