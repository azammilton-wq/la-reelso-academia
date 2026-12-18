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

#### Cerium answers (18 Dec 2026)

| # | Topic | Decision |
|---|---|---|
| 1 | Python | Bundle a portable Python (for Crawl4AI, yt-dlp, Instaloader) |
| 2 | JS runtime | Bun, one runtime shared by Crawlee and the Agent SDK sidecar |
| 3 | Browser | **No separate Chromium.** Use the system WebView that Tauri already uses (WebView2 on Windows), which is lighter and faster |
| 4 | Lifecycle | Starts with Mizcraft, plus a standalone CLI mode |
| 5 | API reach | Localhost only, with a token |
| 6 | Agent access | Both: an MCP server for Claude, REST for scripts |
| 7 | Jobs | One-off scrape, batch list, scheduled re-scrape |
| 8 | Storage | Keep forever by default, with a manual clean-up button |
| 9 | Sessions | **Multiple WebViews**, one per platform account or profile |
| 10 | Login | Log in once inside Cerium; the session is stored |
| 11 | Visibility | **The browsing shows inside the app's chat window**, so you watch Claude use the web live. It never opens an outside Chrome |
| 12 | Proxies | **Ship with proxy rotation built in.** None are ready yet |
| 13 | Rate limits | Yes, with a slow, human-paced mode (random delays, backoff on errors, per-site limits) |
| 14 | Instagram | Public data first. **A burner account is required** for the full-quality work |
| 15 | Instagram data | Everything Instaloader can do: profiles, posts, reels, stories, highlights, comments, hashtags, followers, tagged posts, metadata, media |
| 16 | YouTube | Transcripts, metadata **and video file downloads** |
| 17 | Web | Single pages and whole-site crawls, choosing depth adaptively |
| 18 | Analysis | Rankings, engagement normalised by followers, trends, and Claude summaries |
| 19 | Export | **Claude picks the format with a flag:** `--json`, `--csv`, `--md`, or any custom `--xyz` exporter (a pluggable exporter registry) |
| 20 | Apify compatibility | **Yes.** Existing Apify actors run locally, as their own niche feature |

### Tool 2: C2Render Engine (turns code into video)
Problem: HeyGen/HyperFrames and Lemo-Opuscar render by running many headless Chromium workers. That pushes the hardware hard, runs out of memory often (we hit about 20 MB per frame of leaked memory on the padlock reel and had to render in chunks), and exports slowly.
Goal: a new, much lighter rendering engine that doesn't use headless Chromium and exports very fast.
- Q&A: 20 questions asked on 18 Dec 2026. Answers go below.

#### Prior art (checked 18 Dec 2026; speed claims are the authors' own, not verified)
| Project | What it is | Notes |
|---|---|---|
| fframes | Rust; each frame is an SVG tree drawn by Skia on the GPU, with FFmpeg linked in | Claims 30× faster than Remotion. Gives up HTML/CSS. Most mature of the Rust options |
| fullgpu-render | NVDEC → wgpu → NVENC, keeps a Remotion-style API | Claims 23× faster. NVIDIA only |
| ONDA | Rust, GPU, no browser, React-style authoring | Source-available, not open source |
| raea | React/TS rendered through Rust + Bevy on the GPU | Commercial (revid.ai) |
| rust-motion / rustmotion | Pure-Rust rasteriser with optional wgpu, pipes to FFmpeg, aimed at AI agents | Young |
| motion-canvas-rs | Motion Canvas ideas on vello + Typst, FFmpeg out | Early (0.2.x) |
| vox-engine | CPU, tiny-skia, parallel frames → FFmpeg | Alpha 0.1 |
| Takumi | Rust JSX/HTML-subset → image, supports CSS keyframes | Built for images and GIFs, video via FFmpeg |
| vello / velato | GPU 2D renderer / Lottie on vello (Linebender) | Building blocks, alpha |
| FFCreator / editly | Node + FFmpeg + headless-gl | Slideshow-level, no browser |

**What C2Render would add that none of these has together:**
- Windows-first, with NVENC/AMF/QSV picked automatically
- Driven by Claude over MCP
- Audio mixing and −14 LUFS mastering built in
- Our Lemo-style canvas looks ported
- A live preview that matches the export exactly

**Next step:** benchmark fframes, rustmotion and motion-canvas-rs on a padlock-style scene before deciding to build or fork.

#### C2Render status: **parked (18 Dec 2026)**
For now, Mizcraft uses the existing engines: HyperFrames and the Lemo-Opuscar page renderer.
- Carry over the fixes from the padlock reel: render in chunks with a fresh browser every 120 frames, and limit the number of workers.
- Come back to C2Render later, starting with the benchmark above. The 20 questions are still open.

### Next tools (proposed 18 Dec 2026, in order)
1. **QA Critic:** checks every render automatically (picture, text, audio and facts)
2. **Voice & Sound Studio:** several voice engines, voice cloning, licensed music and SFX library, ducking and mastering
3. **Pulse:** tracks posted reels and feeds what worked into the next script

### Tool 3: QA Critic
Why: on reels #1 and #2 every one of these problems was caught by hand: cropped titles, labels off screen, labels colliding, a "silence" that was louder than the speech, text that wasn't on screen long enough to read, and a wrong fact (the oil tip).
Goal: an automatic check after every render that finds these problems and fixes them, or flags them, before the user sees the video.
- Q&A: 20 questions asked on 18 Dec 2026. Answers go below.

#### QA Critic answers (18 Dec 2026)

| # | Topic | Decision |
|---|---|---|
| 1 | When | A quick pass on draft stills, then a full pass on the final render |
| 2 | Fix or report | Fix simple things itself (label position, subtitle timing, loudness); report anything bigger |
| 3 | Retries | Up to 3 fix-and-recheck rounds, then ask the user |
| 4 | Gate | Block on serious problems (wrong fact, cut-off text, loudness off target); warn on small ones |
| 5 | Safe zones | Instagram Reels 9:16 safe zone, plus TikTok and Shorts |
| 6 | Picture problems | Cut-off text, overlaps, text too small for a phone, low contrast, empty frames, flicker, frozen frames |
| 7 | Look | Scores composition, clutter and hook strength with notes; never blocks delivery |
| 8 | Frames checked | Every scene change, plus 2 frames a second, plus every frame of the first 3 seconds |
| 9 | Reading time | Each subtitle stays up at least 1.8 s, or speech length + 0.6 s if longer |
| 10 | Subtitle match | Speech-to-text on the final mix, compared word by word with the subtitles |
| 11 | Spelling | Checks on-screen text |
| 12 | Loudness | −14 LUFS, peaks below −1 dB |
| 13 | Audio problems | Voice under the music, clipping, a silence louder than the speech, clicks at cuts, dead air over 1.5 s, music running past the end |
| 14 | Sound on action | Warns when an on-screen action has no sound |
| 15 | Facts | Pulls every claim out of the script, needs 2 independent sources each (official or manufacturer first), saves them to FACTS.md |
| 16 | Conflicting sources | Follows the official source, rewrites the line, tells the user what changed |
| 17 | Caption | Checks facts, banned or spammy hashtags, and that the hook is in the first 125 characters |
| 18 | Report | **Exported as a PDF and shown inline in the chat.** One page: pass or fail for each check, thumbnails of the problem frames, what was fixed |
| 19 | Benchmarks | Compares against past reels and niche winners using Pulse data; Apify niche data until Pulse exists |
| 20 | Any video | Works on any MP4 dropped in, not just Mizcraft renders |

### Tool 4: Voice & Sound Studio
Why: Kokoro, the voice used so far, is clear but flat, and that's part of why reel #1 felt average. Music and SFX were built by hand for each reel.
Goal: one studio for narration (several engines, cloning, pacing control), music, SFX, mixing and mastering, with every result shown inline in the chat.
- Q&A: 20 questions asked on 18 Dec 2026. Answers go below.

#### Voice & Sound Studio answers
_(pending)_

### App concept (clarified 18 Dec 2026)
**Mizcraft is a chat app.** It looks and feels like a chatbot, but it works the way Claude Code does, and it's built for making videos.
- The main screen is a chat with Claude.
- Tools such as Cerium, QA Critic and the renderers run from the chat, and their results show inside the chat:
  - videos and stills
  - PDF reports, shown inline
  - Cerium's live web browsing
- No separate dashboards are needed. Every tool should be able to show its output inline.

#### Cerium: points to settle before building
- **WebView as the scraping browser (3, 9, 11):** on Windows, WebView2 is Chromium-based and exposes CDP when started with remote debugging. Playwright, Crawl4AI and Crawlee can connect to it with `connectOverCDP`, so one engine serves the scrapers and also shows live in the chat panel. Instaloader and yt-dlp don't use a browser (plain HTTP), but they can reuse its cookies. Needs a quick spike to prove that Crawl4AI and Crawlee attach cleanly to a WebView2 instance.
- **Built-in proxies (12):** you can't ship working proxies, and free public proxy lists are slow and can read or alter your traffic. Plan:
  1. A rotation engine with health checks, built in.
  2. Plug-in slots for paid providers and for your own lists.
  3. An optional free-list fetcher, off by default, with a clear warning.
- **Instagram (14, 15):** logged-in scraping breaks Instagram's rules. Keep it on the burner account only, never your main account, and use the slow mode.
- **Video downloads (16):** fine for research and reference. The @zylqorx audit showed that re-uploading other people's clips kills reach, so the output pipeline should use footage only as reference.
- **Apify compatibility (20):** Apify actors run locally against the Apify storage API (datasets, key-value stores, request queues) and `APIFY_*` env vars. Cerium would serve a compatible local API so the `apify` SDK writes to Cerium's SQLite. Scope: JS and Python actors that use the open-source SDK. Actors that depend on Apify's paid cloud features stay out of scope.
