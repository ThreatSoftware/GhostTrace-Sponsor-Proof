import { LuxorSandbox, stdoutText } from "@luxorai/sandbox";
export async function processSample(body: string) {
	if (!process.env.LUXOR_API_KEY) throw Error("disabled");
	const start = performance.now();
	await using session = await new LuxorSandbox().createAndWait({
		name: "ghosttrace",
	});
	const result = await session.exec("bash", {
		args: [
			"-lc",
			'printf %s "$1" | base64 -d | head -c 12000',
			"parser",
			Buffer.from(body).toString("base64"),
		],
	});
	const text = stdoutText(result);
	if (result.exitCode !== 0 || text !== body) throw Error("parser failed");
	return { text, ms: Math.round(performance.now() - start) };
}
