// priority: 100
"use strict";

//#region Utility Functions

/** 
 * Correct strings to replace invalid characters for use in recipe IDs.
 * @param {string} value - The string to correct.
 * @returns {string} The corrected string. Example: `minecraft:iron_ingot` -> `minecraft_iron_ingot`
 */
global.linuxUnfucker = function(value) {
	let str = (value === undefined || value === null) ? "" : String(value);
	// 1. Convert to en_us lowercase first to handle languages like Turkish.
	// 2. Replace all characters except "a-z", "0-9", and "_" with "_".
	// 3. Remove any leading and trailing underscores.
	return str.toLocaleLowerCase('en-US').replace(/[^0-9_a-z]+/g, "_").replace(/^_+|_+$/g, "");
};

/**
 * Implementation of a string.format method akin to C#'s string.format
 * @param {String} format The string format, example: "string formatting is {0}",
 * @param  {...any} args The arguments for the formatting
 * @returns The formatted string.
 */
global.stringFormat = function(format, args) {
    // If args is not an array, treat it as a single argument.
    if (Object.prototype.toString.call(args) !== "[object Array]") {
        args = Array.prototype.slice.call(arguments, 1);
    }

    return String(format).replace(/\{(\d+)\}/g, function(match, index) {
        var i = Number(index);
        return i < args.length && args[i] !== undefined
            ? String(args[i])
            : match;
    });
};

/**
 * Lightens a 6-digit hex color by a percentage.
 * @param {string|number} hex Color as an integer (0xRRGGBB)
 * @param {number} amount How much to lighten by. (0-1)
 * @returns {string|number}
 */
global.lightenHex = function(hex, amount) {
	let r = (hex >> 16) & 0xFF;
	let g = (hex >> 8) & 0xFF;
	let b = hex & 0xFF;

	r = Math.min(255, Math.round(r + (255 - r) * amount));
	g = Math.min(255, Math.round(g + (255 - g) * amount));
	b = Math.min(255, Math.round(b + (255 - b) * amount));

	let result = (r << 16) | (g << 8) | b;
	return result;
};

/**
 * Darkens a 6-digit hex color by a percentage.
 * @param {string|number} hex Color as an integer (0xRRGGBB)
 * @param {number} amount How much to darken by. (0-1)
 * @returns {string|number}
 */
global.darkenHex = function(hex, amount) {
	let r = (hex >> 16) & 0xFF;
	let g = (hex >> 8) & 0xFF;
	let b = hex & 0xFF;

	r = Math.max(0, Math.round(r * (1 - amount)));
	g = Math.max(0, Math.round(g * (1 - amount)));
	b = Math.max(0, Math.round(b * (1 - amount)));

	let result = (r << 16) | (g << 8) | b;
	return result;
};

//#endregion

StartupEvents.registry('item', event => {
    registerTFGItems(event)
})

StartupEvents.registry('block', event => {
	registerTFGBlocks(event)
})

BlockEvents.modification(event => {
	registerAdAstraBlockModifications(event)
	registerAliencraftBlockModification(event)
	registerBeneathBlockModifications(event)
	registerSpeciesBlockModifications(event)
	registerMinecraftBlockModifications(event)
})

ItemEvents.modification(event => {
	registerAdAstraItemModifications(event)
	registerBeneathItemModifications(event)
	registerCreateItemModifications(event)
	registerFirmalifeItemModifications(event)
	registerGTCEuItemModifications(event)
	registerMinecraftItemModifications(event)
    registerSNSItemModifications(event)
	registerSpeciesItemModifications(event)
	registerTFGItemModifications(event)
	registerTFCHotOrNotItemModifications(event)
})

StartupEvents.registry('fluid', event => {
	registerTFGFluids(event)
})

StartupEvents.registry('sound_event', event => {
	registerTFGSounds(event)
})

GTCEuStartupEvents.registry('gtceu:recipe_type', event => {
	registerGTCEuRecipeTypes(event)
})

GTCEuStartupEvents.registry('gtceu:machine', event => {
	registerGTCEuMachines(event)
})

GTCEuStartupEvents.registry('gtceu:tag_prefix', event => {
	registerAE2TagPrefixes(event)
	registerGTCEuTagPrefixes(event)
	registerTFGTagPrefixes(event)
})

GTCEuStartupEvents.registry('gtceu:material', event => {
	registerAE2Materials(event)
	registerCreateMaterials(event)
	registerGreateMaterials(event)
	registerTFGMaterials(event)
})

GTCEuStartupEvents.registry('gtceu:material_icon_set', event => {
	registerTFGIconSets(event)
})

GTCEuStartupEvents.materialModification(event => {
	registerGreateMaterialModification(event)
	registerTFGMaterialModification(event)
})

GTCEuStartupEvents.registry('gtceu:dimension_marker', event => {
	registerTFGDimensionMarkers(event)
})

GTCEuStartupEvents.registry("gtceu:element", event => {
	registerTFGElement(event)
})

GTCEuStartupEvents.craftingComponents(event => {
	registerTFGCraftingComponents(event)
})

PlaceMatsStartupEvents.placeMatDefinitions(event => {
	registerTFGPlacedItemDefinitions(event);
});

Platform.mods.primitive_creatures.name = "Primitive Creatures";
Platform.mods.tfg.name = "TerraFirmaGreg";
Platform.mods.kubejs.name = "TerraFirmaGreg";
Platform.mods.wan_ancient_beasts.name = "Wan's Ancient Beasts";
Platform.mods.mts.name = "Immersive Vehicles";
