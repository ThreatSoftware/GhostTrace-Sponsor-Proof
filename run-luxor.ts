import assert from "node:assert/strict";
import sample from "./sample.json";
import { processSample } from "./luxor";

const result = await processSample(sample.body);
assert.equal(result.text, sample.body);
console.log(JSON.stringify({
	verifiedAt: new Date().toISOString(),
	provider: "Luxor Sandbox",
	sdk: "@luxorai/sandbox",
	task: "Decode and verify a synthetic evidence document",
	title: sample.title,
	output: result.text,
	latencyMs: result.ms,
}, null, 2));
