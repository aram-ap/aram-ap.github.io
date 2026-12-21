---
title: LlamaUI
summary: A fast, keyboard-first desktop chat app for local language models running in Ollama, written in Rust.
year: "2026"
role: Author
stack: [Rust, Iced, Wry, Ollama]
order: 8
status: ongoing
links:
  - { label: GitHub, url: "https://github.com/aram-ap/LlamaUI" }
cover: ./img/llamaui.png
coverAlt: LlamaUI's main window, with chats on the left, an empty conversation in the middle and model settings on the right
---

LlamaUI is a local-first chat app for [Ollama](https://ollama.com/). Conversations and settings stay on your machine as JSON files.

## Features

- Chat with any local model, and list, load, unload and monitor models from the app.
- Markdown, LaTeX and syntax-highlighted code in the transcript.
- Assistant profiles with their own system prompts and preferred models.
- Image attachments for vision models, and text from PDFs.
- Dark, light and high-contrast themes, adjustable UI scale and font size.
- Customizable key bindings and full-text search across past chats.

## How it's built

The interface uses [Iced](https://iced.rs/), a type-safe, Elm-style GUI library for Rust: the sidebar, composer, settings and layout are native widgets. The transcript is rendered in an embedded [Wry](https://github.com/tauri-apps/wry) webview, which handles rich typography and math. A custom asynchronous bridge passes messages between the two.
