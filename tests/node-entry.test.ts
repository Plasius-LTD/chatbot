import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("built package root without a CSS loader", () => {
  it.each(["commonjs", "module"])("loads and server-renders in plain Node %s", (mode) => {
    // Exercise package self-resolution after build, outside Vitest's transform pipeline.
    const load = mode === "module" ? "await import" : "require";
    const result = spawnSync(process.execPath, [`--input-type=${mode}`, "-e", `
      const { ChatBot } = ${load}("@plasius/chatbot");
      const { createElement } = ${load}("react");
      const { renderToString } = ${load}("react-dom/server");
      const html = renderToString(createElement(ChatBot, { title: "Support" }));
      process.stdout.write(html);
    `], { encoding: "utf8", timeout: 15_000 });
    expect(result.status, result.stderr).toBe(0);
    expect(result.stdout).toContain('class="chatbotcontainer"');
    expect(result.stdout).toContain("Support");
    expect(result.stdout).toContain('class="inputbox"');
  });

  it("keeps native server class names aligned with the CSS module", async () => {
    const { default: classes } = await import("../src/styles/chatbot.node.js");
    const css = readFileSync("src/styles/chatbot.module.css", "utf8");
    const names = new Set(Array.from(css.matchAll(/\.([A-Za-z_][\w-]*)/gu), match => match[1]));
    expect(classes).toEqual(Object.fromEntries(Array.from(names, name => [name, name])));
  });
});
