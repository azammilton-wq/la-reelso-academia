# Mizcraft: project notes

A desktop app that uses Claude to make videos, reels and similar content.
Status: **discovery**. The user explains the whole idea first. Nothing gets built until we've discussed it.

## Decided (18 Dec 2026)

| Topic | Decision |
|---|---|
| App shell | Tauri, with a Rust core |
| Agent | Claude Agent SDK (TypeScript) running as a sidecar, talking to the Rust core over stdio |
| Users | Just the owner and their team, for now |
| Auth | Each user's own Anthropic API key or `ant auth login`. Third-party apps can't use claude.ai sign-in. |
| First platform | Windows |

## Facts to keep in mind

- The Agent SDK only comes in Python and TypeScript, and it runs the Claude Code binary underneath. The sidecar has to ship a Node or Bun runtime, plus Claude Code, inside the Windows installer.
- Branding: we can say "Powered by Claude", but we can't call it "Claude Code" or copy Claude Code's look.
- What we've learned so far from the reels (`reels/01`, `reels/02`):
  - The sketch-explainer pipeline works: script → voice (Kokoro) → cues → canvas page → frames → mix → −14 LUFS master.
  - Rendering frames in a browser leaks about 20 MB per frame. Render in chunks with a fresh browser each time.
  - Fact-check every claim before voicing it. The padlock oil tip was wrong at first.
  - Research shows the best niches for small accounts are #howitworks / science explainers and AI-built indie games and gadgets.

## Still open (to discuss after the walkthrough)

- MVP scope: what the first version does end to end
- Rendering engine: browser canvas (what we use today) or native Rust (wgpu or similar)
- Voice, music and SFX sources, and their licences
- Where projects and assets live (local folders, a database)
- A repo for Mizcraft (separate from `la-reelso-academia`?)

## Walkthrough notes from the user

### App-wide
- Built-in tools and skills come bundled with the app.
- About 3–4 custom tools.
- Every skill we've used so far gets bundled (reel research, hooks, captions, HyperFrames, Lemo-Opuscar styles, humanizer, and so on).

### Tool 1: Cerium (a local Apify replacement, in Rust)
Goal: one local engine for scraping and data analysis that runs on your own machine, with no Docker.
- **Control plane:** Rust, using Axum (HTTP API) and SQLite (jobs, results, sessions).
- **Extraction sidecars:**
  - **Crawl4AI:** web pages turned into clean, LLM-ready Markdown
  - **Crawlee:** custom scraping scripts in Node or Bun
  - **yt-dlp:** YouTube transcripts and metadata
  - **Instaloader / Playwright:** Instagram
- **Shared:** one embedded Chromium for all of them, with cookie and session management built in, plus proxy rotation.
- **Sources:** websites, YouTube, Instagram, and other platforms. It scrapes the data, structures it, and analyses it, all from one portable tool.
- Q&A: 20 questions asked on 18 Dec 2026. Answers go below.

#### Cerium answers
_(pending)_
