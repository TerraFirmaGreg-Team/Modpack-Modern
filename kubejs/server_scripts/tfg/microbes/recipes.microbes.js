// priority: 0
"use strict";

/**
 * @param {Internal.RecipesEventJS} event
 */
function registerTFGMicrobeRecipes(event) {

	const microbes = getTFGMicrobes()

	//#region Regeneration

	// One regeneration recipe per species. Inputs, outputs, duration and conditions all come from the species:
	// growth form and cell size (data.microbes.js), native environment from its traits, and its medium.
	// Accepts Edited strains but output without NBT - Better system to be developped in the future.
	generateTFGMicrobeRecipes(microbes, {
		id: 'regeneration',
		filter: m => true,
		medium: true,
		category: TFGRecipeCategories.MICROBIAL_BIOREACTOR,
		build: (m, id) => {
				const form = TFG_MICROBE_GROWTH_FORMS[m.growthForm]
				const size = TFG_MICROBE_CELL_SIZES[m.cellSize]
				const oxygen = TFG_MICROBE_OXYGEN_CLASSES[m.oxygen]
				const min = form.outputs[0]
				const max = form.outputs[1]

				const recipe = event.recipes.tfg.bioreactor(id)
					.chancedInput(m.culture(1), Math.round(size.consume * form.consume))
					.itemInputs(`${max}x gtceu:petri_dish`)
					.duration(Math.round(20 * 60 * form.duration * oxygen.duration))
					.EUt(GTValues.VA[GTValues.IV])

				if (min === max)
					recipe.itemOutputs(m.culture(max))
				else
					recipe.itemOutputsRanged(m.culture(1), min, max)

				return recipe
		}
	})

	//#endregion

	//#region Environment recipes (any species tolerating the environment with edited strains too)

	/**
	 * Ambient temperature and acidic = acidophile mesophiles (eg. Acidithiobacillus)
	 * It's ambient temperature due to it falling back on default for temperature and oxygen
	 * 
	 * 
	 */

	addTFGMicrobeInput(
	event.recipes.tfg.bioreactor('tfg:microbes/chalcopyrite_bioleaching')
		.itemInputs(Item.of('gtceu:crushed_chalcopyrite_ore', 1))
		.itemOutputs(Item.of('gtceu:copper_dust', 2))
		.duration(20 * 5)
		.EUt(GTValues.VA[GTValues.IV])
		.circuit(1)
		.category(TFGRecipeCategories.MICROBIAL_BIOREACTOR),
	{ environment: { ph: 'acidic' }, chance: 2000 })

	addTFGMicrobeInput(
	event.recipes.gtceu.large_chemical_reactor('tfg:microbes/chalcopyrite_bioleaching')
		.itemInputs(Item.of('gtceu:crushed_chalcopyrite_ore', 1))
		.itemOutputs(Item.of('gtceu:copper_dust', 2))
		.duration(20 * 5)
		.EUt(GTValues.VA[GTValues.IV])
		.circuit(1)
		.category(TFGRecipeCategories.MICROBIAL_LARGE_CHEMICAL),
	{ environment: { ph: 'acidic' }, chance: 2000 })

	// Same as chalcopyrite_bioleaching but if the microbe has copper resistance can be better
	addTFGMicrobeInput(
	event.recipes.tfg.bioreactor('tfg:microbes/intensive_chalcopyrite_bioleaching')
		.itemInputs(Item.of('gtceu:crushed_chalcopyrite_ore', 2))
		.itemOutputs(Item.of('gtceu:copper_dust', 5))
		.duration(20 * 5)
		.EUt(GTValues.VA[GTValues.IV])
		.circuit(2)
		.category(TFGRecipeCategories.MICROBIAL_BIOREACTOR),
	{ environment: { ph: 'acidic' }, requires: { resistance: 'copper' }, chance: 2000 })

	addTFGMicrobeInput(
	event.recipes.tfg.bioreactor('tfg:microbes/gold_biooxidation')
		.itemInputs(Item.of('gtceu:crushed_pyrite_ore', 1))
		.itemOutputs(Item.of('gtceu:iron_dust', 1))
		.chancedOutput(Item.of('gtceu:gold_dust', 10), 3000)
		.duration(20 * 5)
		.EUt(GTValues.VA[GTValues.IV])
		.category(TFGRecipeCategories.MICROBIAL_BIOREACTOR),
	{ environment: { ph: 'acidic', temperature: 'warm', oxygen: 'aerobic' }, chance: 2000 })

	// Species recipe (only this species in an environment it tolerates)

	// Only Streptomyces make it (with default environment: ambient, neutral, aerobic)
	addTFGMicrobeInput(
	event.recipes.tfg.bioreactor('tfg:microbes/streptomycin')
		.itemInputs(Item.of('minecraft:sugar', 2), Ingredient.of('#tfc:dirt'))
		.inputFluids(Fluid.of('gtceu:distilled_water', 500))
		.itemOutputs(Item.of('gtceu:copper_dust', 10))
		.duration(20 * 5)
		.EUt(GTValues.VA[GTValues.IV])
		.category(TFGRecipeCategories.MICROBIAL_BIOREACTOR),
	{ species: 'streptomyces', chance: 1000 })

	// Arthrospira to make biomass but nc
	addTFGMicrobeInput(
	event.recipes.tfg.bioreactor('tfg:microbes/spirulina_biomass')
		.inputFluids(Fluid.of('gtceu:carbon_dioxide', 500))
		.outputFluids(Fluid.of('gtceu:biomass', 500))
		.addCondition(TFGConditions.lightLevel(12))
		.duration(20 * 30)
		.EUt(GTValues.VA[GTValues.EV])
		.category(TFGRecipeCategories.MICROBIAL_BIOREACTOR),
	{ species: 'arthrospira', environment: { ph: 'alkaline' }, notConsumable: true })

	// Edit only recipes (no species have it naturally)

	// Mercury resistance only exists with ZPM editing
	addTFGMicrobeInput(
	event.recipes.tfg.bioreactor('tfg:microbes/mercury_cleaning')
		.inputFluids(Fluid.of('tfg:aciditic_waste', 1000))
		.outputFluids(Fluid.of('gtceu:mercury', 500))
		.outputFluids(Fluid.of('minecraft:water', 500))
		.duration(20 * 5)
		.EUt(GTValues.VA[GTValues.ZPM])
		.category(TFGRecipeCategories.MICROBIAL_BIOREACTOR_HIDDEN),
	{ requires: { resistance: 'mercury' }, chance: 1000 })


}