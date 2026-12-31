#!/usr/bin/env node
/**
 * Deterministic design checks for Bakuly2027.
 * Fails on missing image/video dimensions, banned filler phrases in shipped copy,
 * and Kitabu / Space Ya Tech on /cv.
 */
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const root = process.cwd();
const failures = [];

const FILLER = [
  "delve",
  "seamless",
  "seamlessly",
  "cutting-edge",
  "state-of-the-art",
  "game-changer",
  "world-class",
  "best-in-class",
  "please note",
  "in order to",
  "feel free",
  "don't hesitate",
  "it’s worth noting",
  "it's worth noting",
  "leverage our",
  "robust solution",
];

const CV_FORBIDDEN = [/kitabu/i, /space\s*ya\s*tech/i];

function walk(dir, acc = []) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    const stat = statSync(path);
    if (stat.isDirectory()) walk(path, acc);
    else acc.push(path);
  }
  return acc;
}

function lineOf(source, index) {
  return source.slice(0, index).split("\n").length;
}

function readTags(source, tagName) {
  const tags = [];
  const startRe = new RegExp(`<${tagName}\\b`, "g");
  let match;
  while ((match = startRe.exec(source))) {
    let i = match.index + match[0].length;
    let quote = null;
    let depth = 0;
    while (i < source.length) {
      const ch = source[i];
      if (quote) {
        if (ch === quote && source[i - 1] !== "\\") quote = null;
      } else if (ch === '"' || ch === "'" || ch === "`") {
        quote = ch;
      } else if (ch === "{") {
        depth += 1;
      } else if (ch === "}") {
        depth = Math.max(0, depth - 1);
      } else if (ch === ">" && depth === 0) {
        tags.push({ start: match.index, text: source.slice(match.index, i + 1) });
        break;
      }
      i += 1;
    }
  }
  return tags;
}

function hasAttr(tag, name) {
  return new RegExp(`\\b${name}\\s*=`).test(tag);
}

function checkMedia(file, source) {
  for (const tagName of ["img", "ShimmerImage", "video"]) {
    for (const tag of readTags(source, tagName)) {
      if (!hasAttr(tag.text, "width") || !hasAttr(tag.text, "height")) {
        failures.push(
          `${relative(root, file)}:${lineOf(source, tag.start)} <${tagName}> needs width and height. Fix: pass the asset's intrinsic pixel size.`,
        );
      }
    }
  }
}

function checkFiller(file, source) {
  const lower = source.toLowerCase();
  for (const phrase of FILLER) {
    const needle = phrase.toLowerCase();
    let from = 0;
    while (from < lower.length) {
      const at = lower.indexOf(needle, from);
      if (at < 0) break;
      failures.push(
        `${relative(root, file)}:${lineOf(source, at)} banned filler "${phrase}". Fix: cut the phrase and name the object or action.`,
      );
      from = at + needle.length;
    }
  }
}

function checkCv(file, source) {
  for (const pattern of CV_FORBIDDEN) {
    const match = pattern.exec(source);
    if (match) {
      failures.push(
        `${relative(root, file)}:${lineOf(source, match.index)} forbidden name "${match[0]}" on /cv. Fix: remove Kitabu and Space Ya Tech from the CV.`,
      );
    }
  }
}

const mediaFiles = [...walk(join(root, "app")), ...walk(join(root, "components"))].filter((file) =>
  /\.(tsx|jsx)$/.test(file),
);
const copyFiles = [
  ...walk(join(root, "app")),
  ...walk(join(root, "components")),
  ...walk(join(root, "lib")),
].filter((file) => /\.(tsx|ts|jsx|js)$/.test(file));
const cvFiles = walk(join(root, "app/cv")).filter((file) => /\.(tsx|ts)$/.test(file));

for (const file of mediaFiles) checkMedia(file, readFileSync(file, "utf8"));
for (const file of copyFiles) checkFiller(file, readFileSync(file, "utf8"));
for (const file of cvFiles) checkCv(file, readFileSync(file, "utf8"));

if (failures.length) {
  console.error(`lint:design failed (${failures.length})`);
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}

console.log("lint:design passed");
