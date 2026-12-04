export type Plugin = {
	slug: string;
	name: string;
	summary: string;
	paragraphs: string[];
	storeUrl: string;
	videoUrl?: string;
	credit?: string;
};

export const plugins: Plugin[] = [
	{
		slug: "lighting-changer-preview",
		name: "Lighting Changer Preview",
		summary:
			"Preview, undo, and export Lighting changers without playtesting.",
		paragraphs: [
			"Select a Lighting Changer and see it in the viewport without entering Play mode. Select several and preview them together. Undo restores the lighting from before the first preview, or you can export the current lighting as a v5.5 or v6 module script.",
			"Replace shows only the changers you selected. Stack layers each new preview on top of the last, so you can build a look up piece by piece.",
			"When the lighting is right, export writes it back out as a changer: one script for v6, or one script per effect for v5.5. It is built for Eternal Towers of Hell lighting changers, and it leaves reverters alone.",
		],
		storeUrl: "https://create.roblox.com/store/asset/84485280727514",
		videoUrl: "https://www.youtube.com/watch?v=zImlCPUj9lc",
	},
	{
		slug: "box-selector",
		name: "Box Selector",
		summary: "Select every part inside a box in one click.",
		paragraphs: [
			"Select parts, models, or folders to use as boxes, then select everything inside them. It is the selection you would otherwise make by hand, around whatever volume you already built.",
			"Majority, the default, keeps parts that sit mostly inside the box. Fully Inside keeps only parts the box contains completely. Touching keeps any part the box overlaps. Locked parts are left alone.",
			"You can use up to a hundred boxes at once. If a selection grows very large, Studio’s output will say so.",
		],
		storeUrl: "https://create.roblox.com/store/asset/111950612900633",
		videoUrl: "https://www.youtube.com/watch?v=cAQMSoEAMnM",
		credit: "The idea, and an early snippet, came from orena_x.",
	},
	{
		slug: "button-manager",
		name: "Button Manager",
		summary:
			"Explore color groups and buttons, highlight their platforms, and preview their pressed states.",
		paragraphs: [
			"Browse every button in a tower, along with its connected platforms and color group. Search for individual color groups, or preview how a button and platforms look like when pressed.",
			"Select a button and its platforms are outlined in the viewport. Press previews the pressed state. Unpress, or leaving the panel, puts the button back. Those previews are saved in the place, so a Studio crash does not leave a button stuck down.",
			"Arrows can be drawn the way Tower Creator draws them. Written for EToH v6 and v5.5.",
		],
		storeUrl: "https://create.roblox.com/store/asset/102588250960718",
		videoUrl: "https://www.youtube.com/watch?v=536xdCWU29o",
	},
];

export function getPlugin(slug: string) {
	return plugins.find((plugin) => plugin.slug === slug);
}

export function youtubeEmbedUrl(url: string) {
	try {
		const parsed = new URL(url);
		const id =
			parsed.searchParams.get("v") ??
			(parsed.hostname === "youtu.be" ? parsed.pathname.slice(1) : null);
		return id ? `https://www.youtube-nocookie.com/embed/${id}` : undefined;
	} catch {
		return undefined;
	}
}
