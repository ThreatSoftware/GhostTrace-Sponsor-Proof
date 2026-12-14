import { z } from "zod";

const env = {
	NEBIUS_BASE_URL: "https://api.tokenfactory.nebius.com/v1",
	NEBIUS_API_KEY: process.env.NEBIUS_API_KEY,
	NEBIUS_MODEL: process.env.NEBIUS_MODEL,
};

export async function complete(
	system: string,
	input: unknown,
	timeout = 120000,
	maxTokens = 4000,
) {
	const start = performance.now();
	const r = await fetch(env.NEBIUS_BASE_URL + "/chat/completions", {
		method: "POST",
		redirect: "error",
		signal: AbortSignal.timeout(timeout),
		headers: {
			Authorization: "Bearer " + env.NEBIUS_API_KEY,
			"Content-Type": "application/json",
		},
		body: JSON.stringify({
			model: env.NEBIUS_MODEL,
			max_tokens: maxTokens,
			messages: [
				{ role: "system", content: system },
				{ role: "user", content: JSON.stringify(input) },
			],
		}),
	});
	if (!r.ok) throw Error(r.status === 429 ? "rate_limited" : "provider_error");
	const data = z
		.object({
			model: z.string(),
			choices: z
				.array(z.object({ message: z.object({ content: z.string() }) }))
				.min(1),
			usage: z.object({ total_tokens: z.number() }).nullish(),
		})
		.parse(await r.json());
	return {
		items: JSON.parse(data.choices[0].message.content) as unknown,
		metrics: {
			model: data.model,
			ms: Math.round(performance.now() - start),
			tokens: data.usage?.total_tokens ?? "unavailable",
		},
	};
}
