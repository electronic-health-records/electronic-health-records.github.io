# electronic-health-records.github.io

The source for <https://electronic-health-records.github.io>, the public site of the
[Electronic Health Record](https://github.com/electronic-health-records/electronic-health-records) project.

**Pre-release software. Not for clinical use. Do not enter real patient data.**

```sh
pnpm install
pnpm run dev
pnpm test
```

Content is Markdown in [`locales/`](locales), in English, Welsh, Mandarin, Arabic and Hindi. See [`spec/locale/index.md`](spec/locale/index.md).

Pushing to `main` deploys through [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml). See [`AGENTS.md`](AGENTS.md).
