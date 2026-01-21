# Sentinel Security Journal

This journal tracks CRITICAL security learnings, vulnerability patterns, and architectural gaps.
It is NOT a changelog. See AGENTS.md for more details.

## 2026-01-21 - Security Baseline Established
**Vulnerability:** New repository lacked secret exclusions and security tracking.
**Learning:** Empty repositories are often the source of accidental secret leaks when first commits are made without gitignore.
**Prevention:** Established strict .gitignore and initialized security journal immediately.
