# My Portfolio — Agent Rules

Read `PROJECT_HANDOFF.md` first, then `README.md`, package scripts, and the current Git status.

## Authority and scope

- The repository is the canonical source for the public portfolio site.
- Keep private Digital Resume source data out of this repository.
- Use only the sanitized `src/data/public_resume_data.json` for bundled public content.
- Do not silently change the public career narrative, featured projects, sensitive contact/location data, or deployment target.

## Verification

Before reporting completion, run:

```bash
npm run lint
npm run build
```

Use a browser or preview check for visual/UI changes. Record failures and warnings rather than claiming a clean result.

## Handoff trace

For durable changes, add a dated entry to `PROJECT_HANDOFF.md` with the scope, changed files, branch/commit, verification result, and remaining risks. Do not rewrite historical entries or create a competing current-state file.
