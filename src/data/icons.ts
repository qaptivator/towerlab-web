import type { ImageMetadata } from "astro";
import lighting from "../assets/LightingChangerPreview_Icon_256.png";
import box from "../assets/BoxSelect_Icon_256.png";
import button from "../assets/ButtonManager_Icon_256.png";

export const pluginIcons: Record<string, ImageMetadata> = {
	"lighting-changer-preview": lighting,
	"box-selector": box,
	"button-manager": button,
};
