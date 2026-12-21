---
title: Veritas
summary: A browser extension and web platform that flags misinformation and bias in the pages you read.
year: "2026"
role: Developer
stack: [TypeScript, React, Next.js, Python, FastAPI, Chrome extension]
order: 10
status: complete
links:
  - { label: GitHub, url: "https://github.com/aram-ap/Veritas-Detect" }
---

Veritas checks web content for misinformation and bias. It has three parts:

- **Chrome extension** (Manifest V3, React and Vite) that analyses the page you're on.
- **Web platform** (Next.js) with a dashboard, sign-in through Auth0, and an API gateway that passes requests to the model service.
- **ML service** (Python and FastAPI) that does the analysis.
