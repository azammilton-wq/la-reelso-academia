# Reel #1: "Why is the head of a wrench crooked?"

**Niche:** Hidden science of everyday things · **Format:** Faceless, animated explainer + voiceover · **Goal:** Followers (shares to non-followers)
**Modelled on:** @seethroughworks tape-measure Reel (43.5M plays). We borrow its structure; the object, words and visuals are ours.

## The fact (checked)
An open-end wrench's jaws sit at about **15° to the handle**. A hex nut repeats its shape every 60°. If there's only room to swing the handle **30°**, you turn the nut, **flip the wrench over**, and the head now tilts 15° the other way, so it fits back on the nut in the same spot. Turn, flip, turn, flip. That's how mechanics undo bolts in tight engine bays.

## Specs
| Item | Setting |
|---|---|
| Size | 1080 × 1920 (9:16), 30 fps |
| Length | ~21s, last frame = first frame (seamless loop) |
| Background | Plain dark navy `#0D1424` with a soft glow behind the object |
| Object style | Clean 2.5D metal wrench (chrome gradient), brass-coloured hex nut |
| Captions | Word-by-word, lower centre, white bold sans (e.g. Poppins SemiBold). One keyword coloured per line: **orange `#FFB547`** = object, **red `#FF5A5A`** = "not/mistake", **teal `#5CE1E6`** = the answer |
| Voice | Calm, curious male or female English voice (AI voice via `media-use`, or record your own), about 150 words per minute |
| Sound | Low ambient pad at -24 dB, soft metal "click" SFX on each nut turn, a "whoosh" on the flip |
| Build tool | HyperFrames (HTML → MP4) |

## Storyboard

| # | Time | Voiceover | On-screen caption (keyword) | Visual | Motion / SFX |
|---|---|---|---|---|---|
| 1 | 0.0–2.5s | "Why is the head of a wrench crooked?" | Why is the head of a **wrench** crooked? (orange) | Hero shot: the wrench lies diagonally, filling the frame. A faint circle around the jaw | Slow push-in on the head, the circle pulses once |
| 2 | 2.5–4.0s | "It's not a factory mistake." | It's **not** a mistake. (red) | Macro of the jaw. A straight dashed line runs along the handle, and the jaw clearly misses it | Jaw wiggles slightly, "error" buzz SFX (quiet) |
| 3 | 4.0–6.5s | "It's tilted exactly fifteen degrees." | Tilted exactly **15°** (teal) | A teal angle arc draws between the handle line and the jaw line. Big "15°" number appears above | Arc draws on, the number counts up from 0 to 15 |
| 4 | 6.5–9.5s | "Behind an engine, you might only have room to swing it this far." | Only room to swing **this far** (orange) | Wider shot: wrench on a nut, with dark grey "engine block" walls on both sides. The swing zone is shaded, marked "30°" | Walls slide in from the sides, the shaded wedge fades in |
| 5 | 9.5–12.0s | "Turn the nut. Then flip the wrench over." | Turn it. **Flip it.** (teal) | Wrench turns the nut 30° until it hits the wall. Wrench lifts off and flips over like a coin | "Click" on the turn, "whoosh" on the flip |
| 6 | 12.0–15.0s | "Now the head tilts the other way, and it grabs the nut again." | It **grabs** again. (teal) | Flipped wrench drops back onto the nut in the *same* swing zone. Ghost outline of the old position shows the 15° → -15° change | Snap SFX as the jaws lock on |
| 7 | 15.0–18.5s | "Turn, flip, turn, flip. A bolt comes loose with almost no room." | Turn. Flip. Turn. Flip. (white, fast) | Sped-up loop of the turn-flip cycle, 3 times. The nut visibly unscrews and rises off the bolt | Rhythm speeds up, 4 clicks matched to the words |
| 8 | 18.5–20.0s | "Crooked on purpose." | **Crooked** on purpose. (teal) | Back to the hero shot. Glowing teal circle around the angled jaw | Circle draws on, the music swells slightly |
| 9 | 20.0–21.0s | (silence) | (none) | Exact match of frame 1 | Hard cut, the loop restarts |

## Cover (grid thumbnail)
Frame from beat 3: the wrench with the big teal "15°" arc. Cover text: **"Your wrench is crooked on purpose"**

## Caption draft (finalise later with caption-and-hashtags + humanizer)
> Why is the head of a wrench crooked?
>
> It's angled 15° so you can flip it and keep turning a nut in a space where the handle only swings 30°.
>
> Which tool should I explain next? 👇
>
> #howitworks #engineering #didyouknow #tools #mechanic

## Next Reels in the series (same format)
1. Why do new tyres have little rubber hairs on them?
2. Why is there a tiny hole at the bottom of a padlock?
3. Why do bolts have numbers on their heads?
4. Why are manhole covers round?
5. Why do zippers have "YKK" written on them?

## Build checklist
- [ ] Generate the voiceover (media-use)
- [ ] Build the scenes in HyperFrames (hyperframes + hyperframes-registry for captions)
- [ ] Add SFX and the ambient pad, mix the voice on top
- [ ] Render a 1080×1920 MP4 and check the loop point
- [ ] Post as a Trial Reel first and check the skip rate and shares after 24h
