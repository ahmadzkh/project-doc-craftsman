#!/usr/bin/env node
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const repoArg = process.argv[2] ? path.resolve(process.argv[2]) : process.cwd();
if (!fs.existsSync(repoArg)) {
  console.error(`ERROR: Repository path not found: ${repoArg}`);
  process.exit(1);
}

const repoRoot = repoArg;
const docsDir = path.join(repoRoot, "docs");
const errors = [];
const warnings = [];

function toPosix(p) {
  return p.replace(/\\/g, "/");
}

function walkFiles(dir, predicate) {
  const results = [];
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(full, predicate));
    } else if (entry.isFile() && (!predicate || predicate(full))) {
      results.push(full);
    }
  }
  return results;
}

function isIgnoredDocsPath(relPosix) {
  return (
    relPosix.startsWith("docs/assets/pages/") ||
    relPosix.startsWith("docs/assets/references/") ||
    relPosix.startsWith("docs/50-security-quality/audit/baseline/screenshots/") ||
    relPosix.startsWith("docs/50-security-quality/audit/baseline/raw/") ||
    relPosix.startsWith("docs/.obsidian/") ||
    relPosix === "docs/.obsidian"
  );
}

function stripCodeBlocksAndInline(md) {
  const lines = md.split(/\r?\n/);
  const out = [];
  let inFence = false;
  let fenceChar = "";
  for (const line of lines) {
    const fenceMatch = line.match(/^\s*(```+|~~~+)/);
    if (fenceMatch) {
      const marker = fenceMatch[1][0];
      if (!inFence) {
        inFence = true;
        fenceChar = marker;
      } else if (marker === fenceChar) {
        inFence = false;
        fenceChar = "";
      }
      out.push("");
      continue;
    }
    if (inFence) {
      out.push("");
      continue;
    }
    out.push(line.replace(/`[^`]*`/g, ""));
  }
  return out.join("\n");
}

function parseFrontmatter(md) {
  if (!md.startsWith("---")) return { frontmatter: null, body: md };
  const match = md.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
  if (!match) return { frontmatter: null, body: md };
  const rawFm = match[1];
  const body = md.slice(match[0].length);
  const data = {};
  const lines = rawFm.split(/\r?\n/);
  let currentListKey = null;

  for (const line of lines) {
    if (!line.trim() || line.trim().startsWith("#")) continue;
    const listItem = line.match(/^\s*-\s+(.*)$/);
    if (listItem && currentListKey) {
      let val = listItem[1].trim();
      if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
        val = val.slice(1, -1);
      }
      data[currentListKey].push(val);
      continue;
    }
    currentListKey = null;
    const kv = line.match(/^([A-Za-z0-9_]+):\s*(.*)$/);
    if (kv) {
      const key = kv[1];
      let val = kv[2].trim();
      if (val === "") {
        data[key] = [];
        currentListKey = key;
      } else {
        if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
          val = val.slice(1, -1);
        }
        data[key] = val;
      }
    }
  }
  return { frontmatter: data, body };
}

function extractRelativeLinks(strippedMd) {
  const links = [];
  const regex = /!?\[[^\]]*\]\(([^)]+)\)/g;
  let m;
  while ((m = regex.exec(strippedMd)) !== null) {
    let raw = m[1].trim();
    if (!raw) continue;
    if (raw.startsWith("<") && raw.endsWith(">")) raw = raw.slice(1, -1).trim();
    const spaceIdx = raw.search(/\s+["']/);
    if (spaceIdx > 0) raw = raw.slice(0, spaceIdx).trim();
    if (/^(https?:|mailto:|obsidian:|file:|data:|#)/i.test(raw)) continue;
    links.push(raw);
  }
  return links;
}

// 1. Git tracking hygiene & docs/ naming validation
let gitTrackedFiles = [];
try {
  const out = execFileSync("git", ["-C", repoRoot, "ls-files"], { encoding: "utf8" });
  gitTrackedFiles = out.split(/\r?\n/).filter(Boolean);
} catch {
  // Fallback when running on a non-git directory
  gitTrackedFiles = walkFiles(docsDir).map((f) => toPosix(path.relative(repoRoot, f)));
}

for (const rel of gitTrackedFiles) {
  const norm = toPosix(rel);
  if (
    /(^|\/)\.obsidian(\/|$)/i.test(norm) ||
    /(^|\/)Daily-Logs(\/|$)/i.test(norm) ||
    /(^|\/)Meetings(\/|$)/i.test(norm) ||
    /(^|\/)internship(\/|$)/i.test(norm) ||
    /LOGBOOK_MONEV/i.test(norm) ||
    /\.(zip|docx)$/i.test(norm)
  ) {
    errors.push(`[GIT-HYGIENE] Forbidden file or personal/internship path tracked in Git: ${norm}`);
  }

  if (norm.startsWith("docs/") && !isIgnoredDocsPath(norm)) {
    const subParts = norm.slice("docs/".length).split("/");
    for (const seg of subParts) {
      if (!/^[a-z0-9.-]+$/.test(seg)) {
        errors.push(`[NAMING] Non-kebab-case segment "${seg}" in tracked docs path: ${norm}`);
        break;
      }
    }
  }
}

// Also check untracked non-ignored files inside docs/ for naming compliance
if (fs.existsSync(docsDir)) {
  for (const absFile of walkFiles(docsDir)) {
    const rel = toPosix(path.relative(repoRoot, absFile));
    if (isIgnoredDocsPath(rel)) continue;
    const subParts = rel.slice("docs/".length).split("/");
    for (const seg of subParts) {
      if (!/^[a-z0-9.-]+$/.test(seg)) {
        errors.push(`[NAMING] Non-kebab-case segment "${seg}" on disk: ${rel}`);
        break;
      }
    }
  }
}

// 2. Active files to validate for links & wikilinks
const rootCandidates = ["README.md", "AGENTS.md", "CLAUDE.md", "DESIGN.md", "TASK.md"]
  .map((f) => path.join(repoRoot, f))
  .filter((f) => fs.existsSync(f));

const activeDocsMd = walkFiles(docsDir, (f) => {
  const rel = toPosix(path.relative(repoRoot, f));
  if (isIgnoredDocsPath(rel)) return false;
  if (rel.startsWith("docs/99-archive/")) return false;
  return f.endsWith(".md");
});

const allActiveMd = [...rootCandidates, ...activeDocsMd];

for (const absFile of allActiveMd) {
  const rel = toPosix(path.relative(repoRoot, absFile));
  const content = fs.readFileSync(absFile, "utf8");
  const stripped = stripCodeBlocksAndInline(content);

  // Check wikilinks
  const wlMatches = stripped.match(/\[\[[^\]]+\]\]/g);
  if (wlMatches && wlMatches.length > 0) {
    errors.push(`[WIKILINK] Forbidden wikilink(s) found in ${rel}: ${wlMatches.slice(0, 3).join(", ")}`);
  }

  // Check relative links
  const links = extractRelativeLinks(stripped);
  for (const rawLink of links) {
    const cleanTarget = decodeURIComponent(rawLink.split("#")[0].split("?")[0]);
    if (!cleanTarget) continue;

    // Disallow links from active docs to 99-archive/ (except 90-meta/doc-inventory.md)
    const resolvedAbs = path.resolve(path.dirname(absFile), cleanTarget);
    const resolvedRel = toPosix(path.relative(repoRoot, resolvedAbs));

    if (rel !== "docs/90-meta/doc-inventory.md" && resolvedRel.startsWith("docs/99-archive/")) {
      errors.push(`[ARCHIVE-REF] Active doc ${rel} links to archived file ${resolvedRel}`);
    }

    if (!fs.existsSync(resolvedAbs)) {
      errors.push(`[BROKEN-LINK] ${rel} -> "${rawLink}" (resolved: ${resolvedRel})`);
    }
  }
}

// 3. Canonical frontmatter & code_paths validation (docs/10-product .. docs/60-operations, excluding 50-security-quality/audit/)
const canonicalPrefixes = [
  "docs/10-product/",
  "docs/20-architecture/",
  "docs/30-domain/",
  "docs/40-interfaces/",
  "docs/50-security-quality/",
  "docs/60-operations/"
];

for (const absFile of activeDocsMd) {
  const rel = toPosix(path.relative(repoRoot, absFile));
  const inCanonical = canonicalPrefixes.some((p) => rel.startsWith(p));
  if (!inCanonical || rel.startsWith("docs/50-security-quality/audit/")) continue;

  const content = fs.readFileSync(absFile, "utf8");
  const { frontmatter } = parseFrontmatter(content);
  if (!frontmatter) {
    errors.push(`[FRONTMATTER] Missing YAML frontmatter in canonical doc: ${rel}`);
    continue;
  }

  for (const field of ["title", "status", "owner", "last_verified", "code_paths"]) {
    const val = frontmatter[field];
    const missing = val === undefined || val === "" || (Array.isArray(val) && val.length === 0);
    if (missing) {
      errors.push(`[FRONTMATTER] Missing required field "${field}" in ${rel}`);
    }
  }

  if (Array.isArray(frontmatter.code_paths)) {
    for (const cp of frontmatter.code_paths) {
      const target = path.resolve(repoRoot, cp);
      if (!fs.existsSync(target)) {
        errors.push(`[CODE-PATH] Broken code_paths entry "${cp}" in ${rel}`);
      }
    }
  }
}

// 4. Archive hygiene (docs/99-archive/**/*.md)
const archiveDir = path.join(docsDir, "99-archive");
const archiveMd = walkFiles(archiveDir, (f) => f.endsWith(".md"));
for (const absFile of archiveMd) {
  const rel = toPosix(path.relative(repoRoot, absFile));
  const content = fs.readFileSync(absFile, "utf8");
  const { frontmatter, body } = parseFrontmatter(content);

  if (!frontmatter || frontmatter.status !== "archived") {
    errors.push(`[ARCHIVE-HYGIENE] Missing "status: archived" in ${rel}`);
  }
  if (!frontmatter || !frontmatter.replaced_by) {
    errors.push(`[ARCHIVE-HYGIENE] Missing "replaced_by" in ${rel}`);
  }
  if (!/ARCHIVED/i.test(body)) {
    errors.push(`[ARCHIVE-HYGIENE] Missing ARCHIVED banner in ${rel}`);
  }
}

console.log(`check-docs.mjs: scanned ${allActiveMd.length} active docs, ${archiveMd.length} archive docs`);
if (warnings.length > 0) {
  console.log(`\nWarnings (${warnings.length}):`);
  for (const w of warnings) console.log(`  WARN  ${w}`);
}
if (errors.length > 0) {
  console.error(`\nErrors (${errors.length}):`);
  for (const e of errors) console.error(`  ERR   ${e}`);
  console.error(`\nResult: ${errors.length} errors, ${warnings.length} warnings`);
  process.exit(1);
}

console.log(`Result: 0 errors, ${warnings.length} warnings`);
process.exit(0);
