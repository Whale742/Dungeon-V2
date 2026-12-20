# V1 Source Provenance

- **Original Repository**: `https://github.com/Whale742/dungeon.git`
- **Local Source Path**: `c:\Users\tp6vm\OneDrive\文件\dungeon`
- **Source Branch**: `main`
- **Source Commit SHA**: `70243eadd5a9265312f4c29d0e08aedb66de6bcd`
- **Snapshot Timestamp**: `2026-12-20T21:54:17+08:00`
- **Original Working Tree State**: Clean (unmodified before and after Phase 0)

## Archive Policy

1. Everything under `archive/v1/` is **strictly read-only historical reference** for re-implementing the 15 V1 roles and their presentations in Dungeon Abyss 2.0.
2. **NO formal runtime code** under `server/`, `shared/`, or `public/` may ever import, require, load, or serve any file from `archive/`.
3. Static media assets are stored **once** in `public/assets/` and referenced via `archive/v1/manifests/ASSET_MANIFEST.json` (SHA-256 verified) — never duplicated into `archive/v1/`.
4. No `.env`, API keys, Service Role keys, admin tokens, or user credentials were copied into this archive.
