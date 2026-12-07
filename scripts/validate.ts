#!/usr/bin/env node
import { readFile, readdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

type Category = "flow" | "stack" | "meta";
type Status = "planned" | "active" | "deprecated";

interface AdaptedFrom {
  source: string;
  skills: string[];
  via?: string;
}

interface Entry {
  category: Category;
  core: boolean;
  status: Status;
  description: string;
  replaces?: string[];
  replacedBy?: string;
  transition?: string;
  adaptedFrom?: AdaptedFrom[];
}

interface SourceEntry {
  license: string;
  adaptedSkills: string[];
  originals: string[];
  via?: string;
}

interface SourcesFile {
  version: number;
  sources: Record<string, SourceEntry>;
}

interface Manifest {
  version: number;
  skills: Record<string, Entry>;
}

interface Skill {
  category: Category;
  name: string;
  dir: string;
  file: string;
}

type Frontmatter = Record<string, string>;

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const CATEGORIES: Category[] = ["flow", "stack", "meta"];
const STATUSES: Status[] = ["planned", "active", "deprecated"];
const BANNED = ["/clear", "/compact", "Skill tool", "~/.claude", "disable-model-invocation"];
const SECRETS = [
  /\bghp_[A-Za-z0-9]{20,}/,
  /\bgithub_pat_[A-Za-z0-9_]{20,}/,
  /\bsk-[A-Za-z0-9]{20,}/,
  /\bAKIA[0-9A-Z]{16}\b/,
  /-----BEGIN [A-Z ]*PRIVATE KEY-----/,
];

const errors: string[] = [];
const warnings: string[] = [];
const fail = (message: string): void => {
  errors.push(message);
};
const warn = (message: string): void => {
  warnings.push(message);
};
const clean = (value: string | undefined): string =>
  String(value ?? "").replace(/^["']|["']$/g, "").trim();

function parseFrontmatter(text: string): Frontmatter | null {
  const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
  if (!match) return null;

  const lines = (match[1] ?? "").split(/\r?\n/);
  const flat: Frontmatter = {};
  let current: string | null = null;
  let index = 0;

  while (index < lines.length) {
    const raw = lines[index] ?? "";
    const keyMatch = raw.match(/^\s*([A-Za-z0-9_-]+):\s*(.*)$/);
    if (!keyMatch) {
      index += 1;
      continue;
    }

    const indent = raw.length - raw.trimStart().length;
    const key = keyMatch[1] ?? "";
    let value = (keyMatch[2] ?? "").trim();

    if (value === ">" || value === "|" || value === ">-" || value === "|-") {
      const block: string[] = [];
      index += 1;
      while (index < lines.length) {
        const line = lines[index] ?? "";
        if (!/^\s+/.test(line) && line.trim() !== "") break;
        block.push(line.trim());
        index += 1;
      }
      value = block.filter(Boolean).join(" ");
      if (indent === 0) current = key;
      flat[indent === 0 ? key : `${current}.${key}`] = clean(value);
      continue;
    }

    index += 1;
    if (indent === 0) {
      current = key;
      if (key === "metadata" && value === "") continue;
      flat[key] = clean(value);
    } else {
      flat[`${current}.${key}`] = clean(value);
    }
  }

  return flat;
}

async function collectSkills(): Promise<Skill[]> {
  const found: Skill[] = [];
  const skillsRoot = path.join(ROOT, "skills");

  for (const category of CATEGORIES) {
    const categoryDir = path.join(skillsRoot, category);
    if (!existsSync(categoryDir)) continue;

    for (const entry of await readdir(categoryDir, { withFileTypes: true })) {
      if (!entry.isDirectory()) continue;
      const dir = path.join(categoryDir, entry.name);
      const file = path.join(dir, "SKILL.md");
      if (existsSync(file)) {
        found.push({ category, name: entry.name, dir, file });
      } else {
        warn(`skills/${category}/${entry.name}/ has no SKILL.md`);
      }
    }
  }

  for (const entry of await readdir(skillsRoot, { withFileTypes: true })) {
    if (!entry.isDirectory() || CATEGORIES.includes(entry.name as Category)) continue;
    if (existsSync(path.join(skillsRoot, entry.name, "SKILL.md"))) {
      warn(`skills/${entry.name}/ uses a flat layout; move it under skills/<category>/`);
    }
  }

  return found;
}

function checkReferences(skill: Skill, text: string): void {
  const linkPattern = /\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g;
  for (const match of text.matchAll(linkPattern)) {
    const target = match[1];
    if (!target) continue;
    if (/^(https?:|mailto:|#)/.test(target) || target.includes("{")) continue;
    const cleanTarget = decodeURIComponent(target.split("#")[0] ?? "");
    if (cleanTarget.startsWith("../")) {
      fail(
        `${skill.name}: reference ${target} escapes the skill directory; refer to other skills by name`,
      );
      continue;
    }
    const resolved = path.resolve(skill.dir, cleanTarget);
    if (!existsSync(resolved)) {
      fail(`${skill.name}: broken reference ${target}`);
    }
  }
}

const manifestPath = path.join(ROOT, "manifest.json");

async function readManifest(): Promise<Manifest> {
  if (!existsSync(manifestPath)) throw new Error("manifest.json not found");
  try {
    return JSON.parse(await readFile(manifestPath, "utf8")) as Manifest;
  } catch (error) {
    throw new Error(`manifest.json is not valid JSON: ${(error as Error).message}`);
  }
}

const manifest = await readManifest().catch((error: Error) => {
  console.error(error.message);
  process.exit(1);
});

const sourcesPath = path.join(ROOT, "sources.json");

async function readSources(): Promise<SourcesFile> {
  if (!existsSync(sourcesPath)) throw new Error("sources.json not found");
  try {
    return JSON.parse(await readFile(sourcesPath, "utf8")) as SourcesFile;
  } catch (error) {
    throw new Error(`sources.json is not valid JSON: ${(error as Error).message}`);
  }
}

const sources = await readSources().catch((error: Error) => {
  console.error(error.message);
  process.exit(1);
});

const entries = manifest.skills ?? {};
const declared = Object.keys(entries);

if (manifest.version !== 1) warn("manifest.version is not 1");
if (sources.version !== 1) warn("sources.version is not 1");

for (const [name, entry] of Object.entries(entries)) {
  const adapted = entry.adaptedFrom;
  if (adapted === undefined) continue;
  if (!Array.isArray(adapted) || adapted.length === 0) {
    fail(`manifest: ${name} adaptedFrom must be a non-empty array`);
    continue;
  }
  for (const reference of adapted) {
    const sourceInfo = sources.sources[reference.source];
    if (!sourceInfo) {
      fail(`manifest: ${name} adaptedFrom source "${reference.source}" is not in sources.json`);
      continue;
    }
    if (!sourceInfo.adaptedSkills.includes(name)) {
      fail(`sources.json: ${reference.source}.adaptedSkills does not list ${name}`);
    }
    if (!Array.isArray(reference.skills) || reference.skills.length === 0) {
      fail(`manifest: ${name} adaptedFrom "${reference.source}" needs a non-empty skills array`);
    }
  }
}

for (const [source, info] of Object.entries(sources.sources)) {
  for (const skill of info.adaptedSkills) {
    const entry = entries[skill];
    if (!entry) {
      fail(`sources.json: ${source} lists unknown skill "${skill}"`);
      continue;
    }
    if (!entry.adaptedFrom?.some((reference) => reference.source === source)) {
      fail(`sources.json: ${source} lists ${skill} but manifest adaptedFrom does not mention it`);
    }
  }
}

for (const [name, entry] of Object.entries(entries)) {
  if (!/^[a-z][a-z0-9-]{1,62}$/.test(name)) {
    fail(`manifest: "${name}" is not a valid skill name`);
  }
  if (!CATEGORIES.includes(entry.category)) {
    fail(`manifest: ${name} has invalid category "${entry.category}"`);
  }
  if (!STATUSES.includes(entry.status)) {
    fail(`manifest: ${name} has invalid status "${entry.status}"`);
  }
  if (typeof entry.core !== "boolean") {
    fail(`manifest: ${name} needs a boolean core field`);
  }
  if (typeof entry.description !== "string" || entry.description.length < 10) {
    fail(`manifest: ${name} needs a description of at least 10 characters`);
  }
  if (entry.replaces !== undefined && !Array.isArray(entry.replaces)) {
    fail(`manifest: ${name} replaces must be an array`);
  }
  if (entry.status === "deprecated" && !entry.replacedBy) {
    fail(`manifest: ${name} is deprecated but has no replacedBy`);
  }
}

const found = await collectSkills();
const foundNames = new Set(found.map((skill) => skill.name));

for (const skill of found) {
  const entry = entries[skill.name];
  if (!entry) {
    fail(`${skill.name}: on disk but missing from manifest.json`);
    continue;
  }
  if (entry.category !== skill.category) {
    fail(`${skill.name}: directory is "${skill.category}", manifest says "${entry.category}"`);
  }
  if (entry.status !== "active") {
    fail(`${skill.name}: on disk but status is "${entry.status}"; set it to active`);
  }
}

for (const [name, entry] of Object.entries(entries)) {
  if (entry.status === "active" && !foundNames.has(name)) {
    fail(`${name}: active in manifest but skills/*/${name}/SKILL.md does not exist`);
  }
  if (entry.status === "planned" && foundNames.has(name)) {
    fail(`${name}: directory exists but status is still planned`);
  }
}

for (const skill of found) {
  const text = await readFile(skill.file, "utf8");
  const frontmatter = parseFrontmatter(text);

  if (!frontmatter) {
    fail(`${skill.name}: SKILL.md has no frontmatter`);
    continue;
  }
  if (frontmatter["name"] !== skill.name) {
    fail(`${skill.name}: frontmatter name is "${frontmatter["name"]}"`);
  }
  const description = frontmatter["description"] ?? "";
  if (description.length < 10 || description.length > 1024) {
    fail(`${skill.name}: description must be between 10 and 1024 characters`);
  }
  if (frontmatter["license"] !== "Apache-2.0") {
    fail(`${skill.name}: license must be Apache-2.0`);
  }
  if (clean(frontmatter["metadata.author"]).toLowerCase() !== "mariomh8") {
    fail(`${skill.name}: metadata.author must be mariomh8`);
  }
  if (!/^\d+\.\d+(\.\d+)?$/.test(clean(frontmatter["metadata.version"]))) {
    fail(`${skill.name}: metadata.version must be a semantic version`);
  }
  if (clean(frontmatter["metadata.category"]) !== skill.category) {
    fail(`${skill.name}: metadata.category must be "${skill.category}"`);
  }

  const lineCount = text.split(/\r?\n/).length;
  if (lineCount > 400) {
    fail(`${skill.name}: SKILL.md has ${lineCount} lines (hard limit is 400)`);
  } else if (lineCount > 200) {
    warn(`${skill.name}: SKILL.md has ${lineCount} lines (target is 200)`);
  }
  if (Buffer.byteLength(text) > 32768) {
    warn(`${skill.name}: SKILL.md is larger than 32 KiB`);
  }

  for (const term of BANNED) {
    if (text.includes(term)) fail(`${skill.name}: banned harness term "${term}"`);
  }
  for (const pattern of SECRETS) {
    if (pattern.test(text)) fail(`${skill.name}: possible secret in SKILL.md`);
  }
  if (text.includes("/opt/data") || text.includes("/Users/")) {
    fail(`${skill.name}: contains a local absolute path`);
  }

  checkReferences(skill, text);
}

for (const message of warnings) console.warn(`warning: ${message}`);
for (const message of errors) console.error(`error: ${message}`);

if (errors.length > 0) {
  console.error(`\n${errors.length} error(s), ${warnings.length} warning(s).`);
  process.exit(1);
}

console.log(`ok: ${found.length} skill(s) checked, ${declared.length} declared, ${warnings.length} warning(s).`);
