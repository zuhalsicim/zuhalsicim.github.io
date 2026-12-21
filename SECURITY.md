# Security Policy

## Supported Versions

| Version                                                       | Supported |
| :------------------------------------------------------------ | :-------- |
| `main` (live deployment at `https://zuhalsicimkaradavut.com`) | Yes       |
| Older commits / forks                                         | No        |

## Security Model

`zuhalsicim.github.io` is a static, prerendered site served over HTTPS via GitHub Pages with no user accounts, cookies, forms, or third-party tracking scripts. We treat the following as security-relevant issues:

- Any Content-Security-Policy (`<meta http-equiv="Content-Security-Policy">`) or `Trusted Types` bypass, DOM XSS vector, or unhashed script execution across any prerendered route or standalone `public/**/*.html` page.
- Any validation flaw in `src/lib/results-api.ts` when parsing untrusted JSON responses from `zuhalsicim-results-api.hf.space`.
- Any supply-chain, GitHub Actions workflow permission, or build-attestation (`actions/attest`) weakness in `.github/workflows/`.
- Any accidental exposure of private personal data in published artifacts.

Architectural details and known GitHub Pages platform constraints (such as meta-delivered CSP directives) are documented in [DECISIONS.md](DECISIONS.md#security).

## Reporting a Vulnerability

Please do **not** open a public GitHub issue for suspected security vulnerabilities.

Report issues privately through either channel:

1. **GitHub Private Vulnerability Reporting (preferred)**: [https://github.com/zuhalsicim/zuhalsicim.github.io/security/advisories/new](https://github.com/zuhalsicim/zuhalsicim.github.io/security/advisories/new)
2. **Direct email**: `sicimzuhal@gmail.com` with the subject line `[SECURITY] zuhalsicim.github.io: <short summary>`.

Include the affected URL or source path, browser/environment details, and a minimal reproduction step.

## Response Timeline

- **Initial acknowledgment**: within 48 hours.
- **Triage and verification**: within 5 days.
- **Remediation**: fix committed with regression coverage in Vitest or Playwright (`tests/e2e/csp.spec.ts` / `scripts/verify-dist.ts`) and redeployed with signed build attestations.
