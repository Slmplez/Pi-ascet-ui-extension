import { VERSION } from "@earendil-works/pi-coding-agent";
import type { Theme } from "@earendil-works/pi-coding-agent";
import type { Component, TUI } from "@earendil-works/pi-tui";
import {
	BRAND_NAME,
	COMPACT_BRAND_LOGO,
	centerLine,
	gradientLogo,
	gradientRule,
	INTRO_MS,
	INTRO_TICK_MS,
	introLogoFrame,
	introRuleFrame,
	nextLogoColorScheme,
	restingLogoFrame,
	visibleWidth,
} from "./logo.ts";

export class AscetHeader implements Component {
	private readonly start = Date.now();
	private readonly colorScheme = nextLogoColorScheme();
	private introTimer: ReturnType<typeof setInterval> | undefined;
	private animating = true;

	constructor(
		private readonly tui: TUI,
		private readonly theme: Theme,
	) {
		this.introTimer = setInterval(() => {
			if (Date.now() - this.start >= INTRO_MS) {
				this.animating = false;
				this.stopIntroTimer();
			}
			this.tui.requestRender();
		}, INTRO_TICK_MS);
	}

	invalidate(): void {}

	dispose(): void {
		this.stopIntroTimer();
	}

	private stopIntroTimer(): void {
		if (!this.introTimer) return;
		clearInterval(this.introTimer);
		this.introTimer = undefined;
	}

	render(width: number): string[] {
		const safeWidth = Math.max(1, width);
		const title = `${this.theme.bold(this.theme.fg("accent", BRAND_NAME))}${this.theme.fg("dim", ` v${VERSION}`)}`;

		const hints = [
			this.theme.fg("dim", "/ commands"),
			this.theme.fg("dim", "! bash"),
			this.theme.fg("dim", "Ctrl+C interrupt"),
			this.theme.fg("dim", "Ctrl+T more"),
		].join(this.theme.fg("muted", "  "));

		const progress = Math.min(1, (Date.now() - this.start) / INTRO_MS);
		const fullLogo = this.animating ? introLogoFrame(progress, this.colorScheme) : restingLogoFrame(this.colorScheme);
		const fullLogoWidth = Math.max(...fullLogo.map(visibleWidth));
		const compactLogo = gradientLogo(COMPACT_BRAND_LOGO, this.colorScheme, this.animating ? (1 - progress) * 0.5 : 0, {
			strength: this.animating ? (1 - progress) ** 1.5 : 0,
			pos: progress,
		});
		const compactLogoWidth = Math.max(...compactLogo.map(visibleWidth));
		const logo =
			fullLogoWidth <= safeWidth
				? fullLogo
				: compactLogoWidth <= safeWidth
					? compactLogo
					: gradientLogo([BRAND_NAME], this.colorScheme, this.animating ? (1 - progress) * 0.5 : 0, {
							strength: this.animating ? (1 - progress) ** 1.5 : 0,
							pos: progress,
						});
		const centeredLogo = logo.map((line) => centerLine(line, safeWidth));
		const body = safeWidth < 42 ? [] : [centerLine(hints, safeWidth)];

		return [
			...centeredLogo,
			centerLine(title, safeWidth),
			...body,
			centerLine(this.animating ? introRuleFrame(safeWidth, progress, this.colorScheme) : gradientRule(safeWidth, this.colorScheme), safeWidth),
		];
	}
}
