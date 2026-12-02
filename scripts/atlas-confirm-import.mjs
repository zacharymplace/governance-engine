import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const atlasRoot = process.env.ATLAS_ROOT ?? "../atlas";
const importPath = "atlas/import.json";
const statusPath = "atlas/status.json";
const lifecyclePath = "metadata/systems-builder-lifecycle.json";

if (!fs.existsSync(importPath)) {
  throw new Error(`Missing Atlas import manifest: ${importPath}. Run npm run atlas:import first.`);
}

if (!fs.existsSync(statusPath)) {
  throw new Error(`Missing imported Atlas status: ${statusPath}. Run npm run atlas:import first.`);
}

const atlasStatus = JSON.parse(fs.readFileSync(statusPath, "utf8"));
const atlasHead = atlasStatus.repo_health?.head ?? "unknown";
const atlasBranch = atlasStatus.repo_health?.branch ?? "unknown";
const engineHead = execFileSync("git", ["rev-parse", "HEAD"], { encoding: "utf8" }).trim();
const now = new Date().toISOString();

// Live reading at confirmation time - not fixture data. This repo has no test suite
// (its simulations do not currently run: they import ../governance/*, which no longer
// exists), so the only executable check is the structural healthcheck. Throws, and no
// claim is written, if it fails. The claim says "structural", not "governance verified".
const healthOutput = execFileSync("bash", ["scripts/healthcheck.sh"], { encoding: "utf8" });
if (!/Governance engine structural check OK\./.test(healthOutput)) {
  throw new Error("Governance Engine healthcheck did not report OK; not writing a claim.");
}
const sourceFiles = healthOutput
  .split("## Source inventory")[1]
  .split("\n")
  .filter((line) => line.startsWith("src/")).length;

// The repo's own declared state, quoted as declared rather than judged.
const lifecycle = JSON.parse(fs.readFileSync(lifecyclePath, "utf8"));

const claimsDir = path.join(atlasRoot, "atlas/claims");
fs.mkdirSync(claimsDir, { recursive: true });
const claimFile = path.join(claimsDir, "governance-engine-import-confirmation.json");

let createdAt = now;
if (fs.existsSync(claimFile)) {
  const existing = JSON.parse(fs.readFileSync(claimFile, "utf8"));
  createdAt = existing.created_at ?? now;
}

const claim = {
  id: "claim_governance_engine_import_confirmed",
  title: "Governance Engine confirmed Atlas import",
  claim: `Governance Engine imported Atlas's export (generated ${atlasStatus.generated_at}, atlas@${atlasBranch}@${atlasHead}) and verified it at governance-engine@${engineHead} on ${now}. Live structural healthcheck at confirmation time: OK, ${sourceFiles} source files (structural only; the repo has no test suite). Declared lifecycle: phase ${lifecycle.phase}, condition ${lifecycle.condition}.`,
  created_at: createdAt,
  updated_at: now,
  source: "governance-engine-atlas-confirm-import",
  confidence: 1,
  status: "verified",
  tags: ["governance-engine", "atlas", "integration", "round-trip"],
  evidence: {
    atlas_head: atlasHead,
    atlas_branch: atlasBranch,
    atlas_export_generated_at: atlasStatus.generated_at,
    governance_engine_head: engineHead,
    governance_engine_healthcheck: "structural-ok",
    governance_engine_source_file_count: sourceFiles,
    governance_engine_lifecycle_phase: lifecycle.phase,
    governance_engine_lifecycle_condition: lifecycle.condition,
    confirmed_at: now
  }
};

fs.writeFileSync(claimFile, JSON.stringify(claim, null, 2) + "\n");

const sync = process.argv.includes("--sync");

if (sync) {
  execFileSync("npm", ["run", "atlas:validate"], { cwd: atlasRoot, stdio: "inherit" });
  execFileSync("npm", ["run", "atlas:index"], { cwd: atlasRoot, stdio: "inherit" });
}

console.log(JSON.stringify({ ok: true, path: claimFile, synced: sync, claim }, null, 2));
