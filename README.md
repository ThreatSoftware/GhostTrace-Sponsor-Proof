# GhostTrace AI sponsor proof

[GhostTrace AI workspace](https://ghosttrace-shipmas.vercel.app/) · Merry Shipmas 2026

## Nebius Token Factory

GhostTrace completed an evidence analysis on the public [About IANA](https://www.iana.org/about) page. It proposed one cited finding. The deployed preview used the [Token Factory chat adapter](token-factory.ts) with the active model `Qwen/Qwen3-30B-A3B-Instruct-2507`.

- **Latency** — 3,739 ms from the adapter starting the request through parsing the provider response.
- **Token Factory usage** — 971 total tokens, read from the provider response's `usage.total_tokens` and saved in the GhostTrace job metrics.
- **Run record** — [nebius-proof.json](nebius-proof.json), 14 December 2026, 13:42 UTC.

## Luxor Agent Cloud

GhostTrace's [Luxor SDK adapter](luxor.ts) created an isolated session, decoded a synthetic evidence document in the sandbox, compared the sandbox output to the original input, and disposed of the session. The verification took **1,105 ms**. [Full run record](luxor-proof.json).

**Sandbox output**

> Northstar Research Group and Harbor Civic Lab opened the joint grant program on 2026-03-01.

## Reproduce

Install [Bun](https://bun.sh/) and run `bun install`. Set `NEBIUS_API_KEY` or `LUXOR_API_KEY` in your local shell and run the matching command. Both commands make real provider calls. The Nebius command uses the documented active model and a fixed synthetic evidence excerpt. The recorded Nebius run above came from GhostTrace's deployed analysis workflow.

```sh
bun run demo:nebius
bun run demo:luxor
```
