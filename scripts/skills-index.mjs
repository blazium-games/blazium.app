// Refresh from a local checkout of https://github.com/blazium-games/blazium-skills.
// Only tracked, committed bytes are indexed. A dirty checkout or Windows newline
// conversion must not change the hashes of the files downloaded from GitHub.
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { writeFileSync } from "node:fs";
if (!process.argv[2]) throw new Error("Usage: node scripts/skills-index.mjs ../blazium-skills");
const git = (...args) => execFileSync("git", ["-C", process.argv[2], ...args]);
const revision = git("rev-parse", "HEAD").toString().trim();
const paths = git("ls-tree", "-r", "--name-only", revision, "skills").toString().split("\n")
  .filter(p => /^skills\/[a-z0-9-]+\/SKILL\.md$/.test(p));
if (!paths.length) throw new Error("No skills found");
const skills = paths.map(path => {
  const data = git("show", revision + ":" + path);
  const front = data.toString().split(/^---\s*$/m)[1] ?? "";
  const name = path.split("/")[1];
  if (front.match(/^name:\s*(\S+)/m)?.[1] !== name) throw new Error(path + " has an inconsistent name");
  const description = front.match(/^description:[ \t]*>[+-]?\r?\n((?:[ \t]+[^\n]*\n?)+)/m)?.[1]?.trim().replace(/\s+/g, " ");
  if (!description) throw new Error(path + " has no description");
  return {
    name, type: "skill-md", description,
    url: "/.well-known/agent-skills/" + name + "/SKILL.md",
    digest: "sha256:" + createHash("sha256").update(data).digest("hex"),
  };
});
const index = { $schema: "https://schemas.agentskills.io/discovery/0.2.0/schema.json", skills };
writeFileSync("app/data/engineSkills.json", JSON.stringify({ revision, index }, null, 2) + "\n");
console.log(skills.length, "skills at", revision);
