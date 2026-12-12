// priority: 0
"use strict";

/**
 * Microbe recipe rules
 *
 * - MEDIUM: what the microbe eats, decided by its category. Always added to regeneration.
 *   Never added to environment recipes (addTFGMicrobeInput).
 * - MEDIUM_OVERRIDES: species specific medium (extra inputs, outputs or unusual conditions)
 * - ENVIRONMENTS: what a recipe provides on each axis (temperature, pH, oxygen): what it adds to the recipe
 *   and which trait values tolerate it. A microbe only runs a recipe if it tolerates every axis.
 * - DEFAULT_ENVIRONMENT: used for every axis a recipe does not declare.
 * - NATIVE_ENVIRONMENT: environment a species needs, from its traits (only regeneration).
 * - GROWTH_FORMS / CELL_SIZES / OXYGEN : regeneration balancing.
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
 * Some microbes need extra inputs, have custom outputs or unusual conditions. This is where you add them.
 * - A function is added after the category medium.
 * - { replace: true, apply } replaces the category medium entirely.
 * - Only applies to Regeneration recipes
 */

const TFG_MICROBE_MEDIUM_OVERRIDES = {
	// Chlorobium, a sulfur bacterium: low light, CO2 for photosynthesis, H2S as electron donor
	chlorobium: {
		replace: true,
		apply: r => r
			.addCondition(TFGConditions.lightLevel(4))
			.inputFluids(Fluid.of('gtceu:carbon_dioxide', 100))
			.inputFluids(Fluid.of('gtceu:hydrogen_sulfide', 100))
			.chancedOutput('gtceu:sulfur_dust', 2500),
	},
}

/**
 * Environments a recipe can provide, per axis.
 * - tolerated: trait values that can live in it
 * - apply: what the environment adds to the recipe
 */

const TFG_MICROBE_ENVIRONMENTS = {
	temperature: {
		cold:    { tolerated: ['psychrophile'],                    apply: r => r.addCondition(TFGConditions.temperatureLessThan(-5)) },
		ambient: { tolerated: ['psychrophile', 'mesophile'],       apply: r => r.addCondition(TFGConditions.temperatureRange(-5, 30)) },
		warm:    { tolerated: ['mesophile', 'thermophile'],        apply: r => r.addCondition(TFGConditions.temperatureRange(30, 80)) },
		hot:     { tolerated: ['thermophile', 'hyperthermophile'], apply: r => r.addCondition(TFGConditions.temperatureRange(80, 120)) },
	},
	ph: {
		acidic:   { tolerated: ['acidophile'],  apply: r => r.inputFluids(Fluid.of('gtceu:sulfuric_acid', 5000)) },
		neutral:  { tolerated: ['neutrophile'] },
		alkaline: { tolerated: ['alkaliphile'], apply: r => r.itemInputs('gtceu:sodium_hydroxide_dust') },
	},
	oxygen: {
		aerobic:      { tolerated: ['obligate_aerobe', 'facultative'],   apply: r => r.addCondition(TFGConditions.atmosphere('#tfg:breathable_air')) },
		facultative:  { tolerated: ['facultative'] },
		microaerobic: { tolerated: ['microaerophile', 'facultative'],    apply: r => r.addCondition(TFGConditions.atmosphere('#tfg:microaerobic_air')) },
		anaerobic:    { tolerated: ['obligate_anaerobe', 'facultative'], apply: r => r.addCondition(TFGConditions.atmosphere('#tfg:anoxic_air')) },
	},
}

/** Used for every axis a recipe does not declare. */
const TFG_MICROBE_DEFAULT_ENVIRONMENT = {
	temperature: 'ambient',
	ph: 'neutral',
	oxygen: 'aerobic',
}

/** Environment a species needs for each of its traits - Only applies to Regeneration recipes. */
const TFG_MICROBE_NATIVE_ENVIRONMENT = {
	temperature: { psychrophile: 'cold', mesophile: 'ambient', thermophile: 'warm', hyperthermophile: 'hot' },
	ph:          { acidophile: 'acidic', neutrophile: 'neutral', alkaliphile: 'alkaline' },
	oxygen:      { obligate_aerobe: 'aerobic', facultative: 'facultative', microaerophile: 'microaerobic', obligate_anaerobe: 'anaerobic' },
}

/**
 * Regeneration behaviour by growth form.
 * - duration: multiplier on the base regeneration duration check recipes.microbes.js
 * - consume:  multiplier on the cell-size chance that the input culture is consumed
 * - outputs:  [min, max] culture produced
 */

const TFG_MICROBE_GROWTH_FORMS = {
	free_living: { duration: 0.75, consume: 1.0, outputs: [2, 2] }, // fast
	colonial:    { duration: 1.0,  consume: 1.0, outputs: [3, 3] }, // bigger output
	biofilm:     { duration: 1.0,  consume: 0.5, outputs: [2, 2] }, // input often kept
	filamentous: { duration: 1.0,  consume: 1.0, outputs: [0, 5] }, // random: big or bad
}

/**
 * Regeneration behaviour by cell size. Chances that the input culture is consumed.
 * Multiplied by the growth form's consume factor.
 */

const TFG_MICROBE_CELL_SIZES = {
	small:  { consume: 3000 },
	medium: { consume: 2000 },
	large:  { consume: 1000 },
}

/**
 * Regeneration behaviour by oxygen trait.
 * - duration: multiplier on the base regeneration duration
 * Obligate aerobes are specialised: in a breathable environment they grow faster
 * While facultative trade speed for being able to live anywhere. Anaerobic metabolism yields less energy, so it's slower.
 */
const TFG_MICROBE_OXYGEN_CLASSES = {
	obligate_aerobe:   { duration: 0.8 },
	facultative:       { duration: 1.0 },
	microaerophile:    { duration: 1.2 },
	obligate_anaerobe: { duration: 1.2 },
}