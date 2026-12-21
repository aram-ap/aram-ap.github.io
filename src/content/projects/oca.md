---
title: OCA, the On-Call Agent
summary: A fully local team of AI agents that detects incidents, finds the root cause, tests a fix in a sandbox and deploys it, without any data leaving the machine.
year: "2026"
role: Software architect
team: Team of four
stack: [Python, Ollama, NVIDIA Nemotron, Docker Compose, Prometheus]
order: 7
status: complete
links:
  - { label: GitHub, url: "https://github.com/aram-ap/oca" }
---

When production goes down, engineers often paste source code, logs and configuration into cloud AI tools to get help. OCA removes that need. It monitors a company's private infrastructure, detects incidents, diagnoses the root cause, develops a fix, proves it in an isolated sandbox and deploys it under strict policy control, all on one machine.

Everything runs on a single ASUS Ascent GX10 (NVIDIA GB10, 128 GB of unified memory). Ollama serves one local Nemotron model to three specialized agents. The Investigator reads logs, metrics and code to find the cause, the Engineer fixes it in a sandbox, and the Guardian reviews the fix before it ships.

I was the software architect. I designed how the systems talk to each other and the overall internal design: the API and the contracts between the AI agents and the platform.

## Design

- **Nothing leaves the box:** no cloud model calls, and no infrastructure data uploaded. The dashboard shows this as live counters.
- **Bounded agents:** each agent uses a fixed set of tools with scoped access, in a limited loop.
- **Command gate:** every command an agent wants to run passes an allowlist and policy check before it runs.
- **Sandbox first:** fixes are reproduced and tested in a separate Docker Compose copy of the system, with before-and-after metrics.
- **Backups:** the system is backed up before a change and restored automatically if it fails.
- **Visible:** a web dashboard shows tickets, a live timeline for each incident, deployments, health and logs, with approve, deny and override buttons.

The whole pipeline runs end to end against a simulated company on a laptop, and against the real Docker Compose company on the GX10.
