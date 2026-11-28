# WebSocket & REST API Reference

## REST endpoints

### `GET /healthz`
Liveness probe. Returns `{"status": "ok"}` when the engine is up.

### `GET /api/config`
Returns runtime feature flags. No authentication required.

```json
{
  "accounts": true,
  "supabase_url": "https://duaaijaftvrvkluhjxxo.supabase.co",
  "supabase_publishable_key": "sb_publishable_...",
  "smartthings": true,
  "llm": "gemini:gemini-3.1-flash-lite"
}
```

### `POST /api/account/connect`
Initiates SmartThings OAuth for the authenticated user. Requires `Authorization: Bearer <supabase_jwt>`.

### `GET /auth/smartthings/callback`
SmartThings OAuth redirect target. Exchanges the code, encrypts the token, stores it.

### `POST /api/alexa`
Alexa custom-skill endpoint. Validates the Alexa signature and routes `LaunchRequest` / `IntentRequest`.

### `GET /api/manuals/search?q=…`
BM25 + dense search over the loaded manuals. Returns up to 5 ranked passages.

---

## WebSocket protocol — `WS /ws/{session_id}`

All messages are JSON. The `type` field is the discriminator.

### Client → Server

#### `query`
Send a user utterance.
```json
{ "type": "query", "text": "What does E3 mean on my washer?" }
```

#### `cancel`
Cancel the current in-flight query.
```json
{ "type": "cancel" }
```

#### `command`
Execute a device command (e.g. restart). Requires account mode.
```json
{ "type": "command", "device_id": "washer-1", "command": "restart" }
```

#### `replay`
Start the scripted replay sequence.
```json
{ "type": "replay" }
```

#### `inject_fault`
(Demo only) Inject a fault code. Keys 1–5 in the UI send this.
```json
{ "type": "inject_fault", "key": 1 }
```

---

### Server → Client

#### `state`
Full home state snapshot (sent on connect and after every device change).
```json
{ "type": "state", "home": { "rooms": [...], "devices": [...] } }
```

#### `token`
One streaming token of the LLM answer.
```json
{ "type": "token", "text": "The E3 error on your washer " }
```

#### `answer`
Final assembled answer with citations.
```json
{
  "type": "answer",
  "text": "The E3 error means…",
  "sources": [{ "label": "WW90T manual p.14", "excerpt": "…" }]
}
```

#### `timeline`
Observability event (shown in the Hood panel).
```json
{ "type": "timeline", "event": "retrieval_start", "ms": 134, "label": "manual search" }
```

#### `agents`
Three-agent diagnosis result.
```json
{
  "type": "agents",
  "intent": { "device": "washer", "fault": "E3" },
  "diagnose": { "cause": "…", "fix": "Run tub clean cycle" },
  "preferences": { "past_commands": [] }
}
```

#### `error`
Server-side error.
```json
{ "type": "error", "message": "LLM tier exhausted" }
```
