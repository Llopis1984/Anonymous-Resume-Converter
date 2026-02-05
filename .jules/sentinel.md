## 2026-02-05 - Strict Content Security Policy by Default

**Vulnerability:** Cross-Site Scripting (XSS) attacks allow attackers to execute malicious scripts in the user's browser.
**Learning:** Establishing a strict Content Security Policy (CSP) at the project's inception prevents the introduction of insecure patterns (like inline scripts) and significantly hardens the application against XSS.
**Prevention:** Implemented a strict CSP in `index.html`: `default-src 'self'; script-src 'self'; style-src 'self'; object-src 'none'; base-uri 'self';`.
