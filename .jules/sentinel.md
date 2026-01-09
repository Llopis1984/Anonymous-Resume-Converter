## 2024-04-18 - Missing Security Scaffolding
**Vulnerability:** The repository was initialized without a `.gitignore` file, creating a high risk of accidental secret leakage (API keys, env vars) and repository pollution with build artifacts.
**Learning:** Even in empty "greenfield" projects, security scaffolding must be the first step. Privacy-focused tools (Resume Converter) require strict source control discipline from day zero.
**Prevention:** Automated checks should ensure `.gitignore` exists and contains secret patterns before allowing commits to main.
