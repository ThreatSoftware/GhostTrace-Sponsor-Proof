import assert from "node:assert/strict";
import sample from "./sample.json";

assert(process.env.NEBIUS_API_KEY, "Set NEBIUS_API_KEY");
process.env.NEBIUS_MODEL ??= "Qwen/Qwen3-30B-A3B-Instruct-2507";
const { complete } = await import("./token-factory");
const response = await complete(
	"Answer based only on the supplied fictional evidence. Return a JSON array with one short answer.",
	{ question: "When did the grant program open according to this statement?", evidence: sample.body },
	20_000,
	256,
);
assert(Array.isArray(response.items) && response.items.length > 0);
assert(typeof response.metrics.tokens === "number" && response.metrics.tokens > 0);
console.log(JSON.stringify({
	verifiedAt: new Date().toISOString(),
	activeModel: process.env.NEBIUS_MODEL,
	...response,
}, null, 2));
