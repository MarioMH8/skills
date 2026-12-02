#!/usr/bin/env node
import { existsSync } from "node:fs";
import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

type Category = "flow" | "stack" | "meta";

interface Entry {
  category: Category;
  status: "planned" | "active" | "deprecated";
}

interface Manifest {
  skills: Record<string, Entry>;
}

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const errors: string[] = [];
const skills = (JSON.parse(await readFile(path.join(ROOT, "manifest.json"), "utf8")) as Manifest).skills;

for (const [name, entry] of Object.entries(skills)) {
  if (entry.status !== "active") continue;
  const page = path.join(ROOT, "docs", "skills", entry.category, `${name}.md`);
  if (!existsSync(page)) {
    errors.push(`missing page: docs/skills/${entry.category}/${name}.md`);
  }
}

const index = await readFile(path.join(ROOT, "docs", "skills", "index.md"), "utf8");
for (const [name, entry] of Object.entries(skills)) {
  if (entry.status !== "active") continue;
  if (!index.includes(`(${entry.category}/${name}.md)`)) {
    errors.push(`missing from docs/skills/index.md: ${entry.category}/${name}.md`);
  }
}

async function walk(directory: string): Promise<string[]> {
  const found: string[] = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const absolute = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      found.push(...(await walk(absolute)));
    } else if (entry.isFile() && entry.name.endsWith(".md")) {
      found.push(absolute);
    }
  }
  return found;
}

const rootDocs = (await readdir(ROOT, { withFileTypes: true }))
  .filter((entry) => entry.isFile() && entry.name.endsWith(".md"))
  .map((entry) => path.join(ROOT, entry.name));

const files = [...rootDocs, ...(await walk(path.join(ROOT, "docs")))];
const linkPattern = /\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g;
let checked = 0;

for (const file of files) {
  const text = await readFile(file, "utf8");
  const prose = text.replace(/```[\s\S]*?```/g, "");

  for (const match of prose.matchAll(linkPattern)) {
    const target = match[1];
    if (!target) continue;
    if (/^(https?:|mailto:|#)/.test(target) || target.includes("{")) continue;

    const [rawPath] = target.split("#");
    if (!rawPath) continue;

    const resolved = path.resolve(path.dirname(file), decodeURIComponent(rawPath));
    checked += 1;
    if (!existsSync(resolved)) {
      errors.push(`${path.relative(ROOT, file)}: broken link ${target}`);
    }
  }
}

for (const message of errors) console.error(`error: ${message}`);

if (errors.length > 0) {
  console.error(`\n${errors.length} error(s), ${checked} link(s) checked.`);
  process.exit(1);
}

console.log(`ok: ${Object.keys(skills).length} skill(s), ${checked} link(s) checked.`);
