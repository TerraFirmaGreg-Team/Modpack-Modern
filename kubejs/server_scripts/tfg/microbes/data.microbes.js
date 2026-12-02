// priority: 0
"use strict";

/**
 * Microbe recipe rules
 *
 * Each rule receives a GT recipe builder and adds what a microbe needs to it.
 * - MEDIUM: what the microbe eats, decided by its category. Applied to regeneration
 *   and to any recipe generated with `medium: true`.
 * - MEDIUM_OVERRIDES: extra medium for one species (e.g its own electron donor like chlorobium using H2S and outputting sulfur).
 * - ENVIRONMENT: where the microbe survives decided by its traits. Applied to every recipe (Regeneration+Recipes).
 *
 * All values are placeholders
 */

const TFG_MICROBE_MEDIUM = {
	photolithoautotroph: r => r
		.addCondition(TFGConditions.lightLevel(12))
		.inputFluids(Fluid.of('gtceu:carbon_dioxide', 1000)),

	photoorganoheterotroph: r => r
		.addCondition(TFGConditions.lightLevel(8))
		.itemInputs('minecraft:sugar'),

	chemolithoautotroph: r => r
		.inputFluids(Fluid.of('gtceu:carbon_dioxide', 1000)),

	chemoorganoheterotroph: r => r
		.itemInputs('16x minecraft:sugar'),

	// Other categories: photolithoheterotroph, photoorganoautotroph, chemolithoheterotroph, chemoorganoautotroph
}

/** 
 * Some microbes have specific traits like needing extra input, having custom outputs or unusual conditions. This is where you add them.
 * { replace: true, apply } replaces the category medium entirely
 */
const TFG_MICROBE_MEDIUM_OVERRIDES = {
	// E.g. Chlorobium as a sulfur bacterium: low level light, required CO2 for photosynthesis, H2S as electron donor
	chlorobium: {
		replace: true,
		apply: r => r
			.addCondition(TFGConditions.lightLevel(4))
			.inputFluids(Fluid.of('gtceu:carbon_dioxide', 100))
			.inputFluids(Fluid.of('gtceu:hydrogen_sulfide', 100))
			.chancedOutput('gtceu:sulfur_dust', 2500),
	},
}

const TFG_MICROBE_ENVIRONMENT = {
	temperature: {
		psychrophile: r => r.addCondition(TFGConditions.climateAvgTemperatureLessThan(5)),
		thermophile: r => r.addCondition(TFGConditions.climateAvgTemperatureRange(25, 45)),
		hyperthermophile: r => r.inputFluids(Fluid.of('gtceu:steam', 4000)).addCondition(TFGConditions.climateAvgTemperatureRange(50, 80)),
	},
	ph: {
		acidophile: r => r.inputFluids(Fluid.of('gtceu:sulfuric_acid', 5000)),
		alkaliphile: r => r.itemInputs('gtceu:sodium_hydroxide_dust'),
	},
	oxygen: {
		obligate_aerobe: r => r.addCondition(TFGConditions.oxygenated(true)),
	},
}

/**
 * Regeneration behaviour by growth form. Placeholder values to be balanced.
 * - duration: multiplier on the base regeneration duration, refer to recipes.microbes.js
 * - consume:  multiplier on the cell-size chance that the input culture is consumed
 * - outputs:  [min, max] cultures produced; a range gives a random amount
 */

const TFG_MICROBE_GROWTH_FORMS = {
	free_living: { duration: 0.75, consume: 1.0, outputs: [2, 2] }, // fast
	colonial:    { duration: 1.0,  consume: 1.0, outputs: [3, 3] }, // bigger output
	biofilm:     { duration: 1.0,  consume: 0.5, outputs: [2, 2] }, // input often kept
	filamentous: { duration: 1.0,  consume: 1.0, outputs: [0, 5] }, // random: big or bad
}
