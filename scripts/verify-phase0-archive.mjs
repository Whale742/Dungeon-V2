import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

const EXPECTED_ROLES = [
  'warrior','mage','archer','assassin','bard',
  'alchemist','druid','paladin','gladiator','stargazer',
  'dreamweaver','samurai','sage','augur','onmyoji',
];
const EXPECTED_ROLE_DOCS = [
  'overview.md','skills.md','passives.md','resources.md','leader-skill.md',
  'equipment.md','interactions.md','presentation.md','sources.md','verification-cases.md',
];
const REQUIRED_TOP_DOCS = [
  'README.md','AGENTS.md','package.json','.gitignore',
  'docs/GDD.md','docs/TDD.md','docs/PROJECT_INDEX.md','docs/MIGRATION_SCOPE.md',
  'docs/DEPENDENCIES.md','docs/DECISIONS.md','docs/KNOWN_ISSUES.md','docs/MISSING_ASSETS.md',
  'docs/presentations/README.md','docs/presentations/SHARED_PRESENTATION.md','docs/gui/README.md',
  'archive/v1/README.md','archive/v1/provenance/PROVENANCE.md','archive/v1/provenance/SOURCE_MAP.md',
  'archive/v1/manifests/ROLE_MANIFEST.json','archive/v1/manifests/ASSET_MANIFEST.json',
];

const errors = [];
let checksPassed = 0;

function assert(cond, msg) {
  if (cond) checksPassed++;
  else errors.push(msg);
}

// 1. Required top-level files
for (const rel of REQUIRED_TOP_DOCS) {
  const full = path.join(ROOT, rel);
  assert(fs.existsSync(full) && fs.statSync(full).size > 0, `Missing or empty required file: ${rel}`);
}

// 2. All 15 roles docs & module boundaries
for (const role of EXPECTED_ROLES) {
  for (const doc of EXPECTED_ROLE_DOCS) {
    const rel = `docs/roles/${role}/${doc}`;
    const full = path.join(ROOT, rel);
    assert(fs.existsSync(full) && fs.statSync(full).size > 20, `Missing or empty role doc: ${rel}`);
  }
  assert(fs.existsSync(path.join(ROOT, 'server', 'modules', 'roles', role, 'README.md')), `Missing module README for ${role}`);
}

// 3. ROLE_MANIFEST.json integrity
const roleManifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'archive/v1/manifests/ROLE_MANIFEST.json'), 'utf8'));
assert(roleManifest.totalRoles === 15, `Expected 15 roles in ROLE_MANIFEST, got ${roleManifest.totalRoles}`);
assert(roleManifest.totalExclusiveEquipments === 47, `Expected 47 exclusive equipments, got ${roleManifest.totalExclusiveEquipments}`);
for (const role of EXPECTED_ROLES) {
  assert(roleManifest.roles.some(r => r.id === role), `Role missing from ROLE_MANIFEST: ${role}`);
}

// 4. ASSET_MANIFEST.json existence & SHA-256 verification
const assetManifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'archive/v1/manifests/ASSET_MANIFEST.json'), 'utf8'));
assert(assetManifest.assets.length > 0, 'ASSET_MANIFEST has 0 assets');
for (const a of assetManifest.assets) {
  const full = path.join(ROOT, a.newPath);
  if (!fs.existsSync(full)) {
    errors.push(`Missing asset on disk: ${a.newPath}`);
    continue;
  }
  const buf = fs.readFileSync(full);
  const hash = crypto.createHash('sha256').update(buf).digest('hex');
  assert(hash === a.sha256 && buf.length === a.sizeBytes, `Hash/size mismatch for ${a.newPath}`);
}

// 5. No executable JS/CSS/HTML in formal runtime dirs (Phase 0 guard) & no archive/ imports
function walk(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    if (ent.name === '.git' || ent.name === 'node_modules') continue;
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) walk(full, out);
    else out.push(full);
  }
  return out;
}

for (const formalDir of ['server', 'shared', 'public/pages', 'public/js', 'public/css', 'tests']) {
  const files = walk(path.join(ROOT, formalDir));
  for (const f of files) {
    const base = path.basename(f);
    const ext = path.extname(f).toLowerCase();
    assert(base === '.gitkeep' || ext === '.md' || ext === '.json', `Unexpected runtime code in Phase 0 formal dir: ${path.relative(ROOT, f)}`);
  }
}

// 6. No secrets / .env / credentials leaked
const secretPatterns = [
  /eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9\.[A-Za-z0-9_-]{20,}/,
  /sb_secret_[A-Za-z0-9_-]{16,}/,
  /SUPABASE_SERVICE_ROLE_KEY\s*=\s*['"]?[A-Za-z0-9._-]{16,}/,
];
assert(!fs.existsSync(path.join(ROOT, '.env')), '.env file must not exist in Dungeon-Abyss-V2');
for (const f of walk(ROOT)) {
  const ext = path.extname(f).toLowerCase();
  if (!['.md', '.js', '.mjs', '.cjs', '.json', '.css', '.html', '.txt'].includes(ext)) continue;
  const text = fs.readFileSync(f, 'utf8');
  for (const re of secretPatterns) {
    if (re.test(text)) {
      errors.push(`Potential secret leaked in ${path.relative(ROOT, f)}`);
    }
  }
}

console.log(`Phase 0 Static Integrity Check: ${checksPassed} passed, ${errors.length} failed.`);
if (errors.length > 0) {
  for (const e of errors) console.error('  FAIL:', e);
  process.exit(1);
}
