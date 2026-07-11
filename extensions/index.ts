import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { getAgentDir, type ExtensionAPI, type ExtensionContext } from "@earendil-works/pi-coding-agent";
import { AscetHeader } from "./AscetHeader.ts";

let quietStartupSynced = false;

function installHeader(ctx: ExtensionContext): void {
	if (!ctx.hasUI || ctx.mode !== "tui") return;
	ctx.ui.setHeader((tui, theme) => new AscetHeader(tui, theme));
}

function ensureQuietStartup(): void {
	if (quietStartupSynced) return;
	quietStartupSynced = true;

	const settingsPath = join(getAgentDir(), "settings.json");
	let settings: Record<string, unknown> = {};
	try {
		settings = JSON.parse(readFileSync(settingsPath, "utf8")) as Record<string, unknown>;
	} catch (error) {
		const code = (error as NodeJS.ErrnoException).code;
		if (code !== "ENOENT") return;
	}

	if (settings.quietStartup === true) return;
	settings.quietStartup = true;

	try {
		mkdirSync(dirname(settingsPath), { recursive: true });
		writeFileSync(settingsPath, `${JSON.stringify(settings, null, 2)}\n`, "utf8");
	} catch {
		// Startup visuals should not fail the session if settings are read-only.
	}
}

export default function vmStartupExtension(pi: ExtensionAPI) {
	pi.on("session_start", async (_event, ctx) => {
		ensureQuietStartup();
		installHeader(ctx);
	});

	pi.on("session_shutdown", async (_event, ctx) => {
		if (ctx.hasUI && ctx.mode === "tui") {
			ctx.ui.setHeader(undefined);
		}
	});

	pi.registerCommand("vm-header-on", {
		description: "Enable the VM startup header",
		handler: async (_args, ctx) => {
			installHeader(ctx);
			ctx.ui.notify("VM header enabled", "info");
		},
	});

	pi.registerCommand("vm-header-off", {
		description: "Restore Pi's built-in header",
		handler: async (_args, ctx) => {
			ctx.ui.setHeader(undefined);
			ctx.ui.notify("Built-in header restored", "info");
		},
	});

}
