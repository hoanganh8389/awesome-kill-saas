# Security

- Report a vulnerability **privately** through the maintainer contact at the end of the README. Do not open a public issue. Include the file, the commit and the steps to reproduce, using synthetic data.
- In scope: a recipe step or command that could harm a reader's machine, prompt injection that gets past `npm run validate`, link or path tricks, secrets or personal data in committed evidence, CI workflow weaknesses.
- Never attach real business data, credentials or customer screenshots to a report.
- Scripts here use no network, except `npm run links` (allowlisted hosts, scheduled), and have no dependencies. Nothing in this repository executes recipe commands.

Details: [docs/SECURITY-AND-LICENSES.md](docs/SECURITY-AND-LICENSES.md).
