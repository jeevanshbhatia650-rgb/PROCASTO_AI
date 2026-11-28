# Demo Walkthrough

## Accessing the demo

Open [procasto.vercel.app/demo](https://procasto.vercel.app/demo). No account needed. You get a private simulated home with three devices: a Samsung washer, a dryer, and an AC unit.

## Keyboard shortcuts

| Key | Action |
|-----|--------|
| `1` | Inject fault E3 on the washer (drum error) |
| `2` | Inject fault HC2 on the dryer (heat sensor) |
| `3` | Inject fault F5 on the washer (door lock) |
| `4` | Inject fault E6 on the AC (ambient sensor) |
| `5` | Inject fault DC on the washer (unbalanced load) |
| `Space` (hold) | Voice input (Chrome/Edge) |
| `R` | Run the scripted replay |
| `Esc` | Cancel current query |

## Suggested walkthrough (60 seconds)

1. Press **1** → the washer shows **E3** in the device grid. An alert badge appears with an **Ask** button.
2. Click **Ask** or switch to the **Assistant** tab and type: *"What's going on with my washer?"*
   - Watch the **head-start timer** in the Hood panel: retrieval began before you finished.
3. Follow up: *"OK, what should I do first?"* — PROCASTO remembers the thread.
4. Try a code the manuals don't cover: *"My dishwasher shows 5C"* → answered from the vector database.
5. Switch to **Diagnose & fix**, select the washer → three agents run in parallel. Review the consensus fix and press **Restart the washer** (safe in demo mode).
6. Toggle **Under the hood** (top-right) → inspect the clause timeline, evidence chain, and agent memory.
7. Press **R** for the scripted replay. When prompted, say *"wait, I meant the dryer"* to test interrupt-and-resume.

## Demo limitations

- Commands (restart, etc.) are simulated — no real device is affected.
- Each visitor gets their own isolated home; faults you inject are private.
- The demo home resets after the WebSocket session closes.
- Voice input requires Chrome or Edge (Web Speech API).
