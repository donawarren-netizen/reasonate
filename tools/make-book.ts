// Runs before every render. Joins the summary and all the lessons into one file,
// complete-book.qmd, which Quarto turns into the downloadable book.
// The order comes from the list below. Never edit complete-book.qmd itself.
const chapters = ["summary", "moves/win-condition", "moves/questions-claims", "moves/supporting-objecting",
  "moves/building-bridges", "moves/breaking-bridges", "moves/combining-moves", "moves/requesting", "moves/reflecting"];
const id = (path: string) => "ch-" + path.split("/").pop();
let book = `---
title: "Reasonate"
subtitle: "A collaborative, game-like approach to productive dialogue"
author: "Dōna Warren"
sidebar: false
format:
  typst:
    papersize: us-letter
    toc: true
    toc-depth: 1
---
`;
for (const c of chapters) {
  const text = Deno.readTextFileSync(c + ".qmd").replaceAll("\r\n", "\n");
  const [, head, body] = text.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/)!;
  const title = head.match(/^title: "(.*)"$/m)![1];
  const linked = body.replace(/\]\((?:\.\.\/)?(?:moves\/)?([\w-]+)\.qmd(#[\w-]+)?\)/g, (all, name) =>
    chapters.some((x) => id(x) === "ch-" + name) ? `](#ch-${name})` : all);
  book += `\n\`\`\`{=typst}\n#pagebreak(weak: true)\n\`\`\`\n\n# ${title} {#${id(c)}}\n${linked}\n`;
}
const old = (() => { try { return Deno.readTextFileSync("complete-book.qmd"); } catch { return ""; } })();
if (old !== book) Deno.writeTextFileSync("complete-book.qmd", book);
