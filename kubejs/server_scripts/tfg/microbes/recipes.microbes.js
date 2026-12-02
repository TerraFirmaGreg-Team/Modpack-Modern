// priority: 0
"use strict";

/**
 * @param {Internal.RecipesEventJS} event
 */
function registerTFGMicrobeRecipes(event) {

	const microbes = getTFGMicrobes()
	console.log(`[TFG Microbes] ${microbes.length} species: ${microbes.map(m => m.id).join(', ')}`)
	microbes.forEach(m => console.log(`[TFG Microbes] ${m.id} -> ${m.culture(1)}`))

	//#region Regeneration Recipe

	// Recipe to regenerate all the microbes. Every settings of the recipe depends of the microbes. You 

	generateTFGMicrobeRecipes(microbes, {
		id: 'regeneration',
		filter: m => true,
		medium: true,
		category: TFGRecipeCategories.MICROBIAL_BIOREACTOR,
		build: (m, id) => {
			const form = TFG_MICROBE_GROWTH_FORMS[m.growthForm]
			const min = form.outputs[0]
			const max = form.outputs[1]

			const recipe = event.recipes.tfg.bioreactor(id)
				.chancedInput(m.culture(1), Math.round(m.consumeChance * form.consume))
				.itemInputs(`${max}x gtceu:petri_dish`)
				.duration(Math.round(20 * 60 * form.duration))
				.EUt(GTValues.VA[GTValues.IV])

			if (min === max)
				recipe.itemOutputs(m.culture(max))
			else
				recipe.itemOutputsRanged(m.culture(1), min, max)

			return recipe
		}
	})

	//#endregion

	//#region Microbes Recipes

	// e.g any acidophile can leach chalcopyrite in the Bioreactor.
	generateTFGMicrobeRecipes(microbes, {
		id: 'example_chalcopyrite_bioleaching',
		filter: m => m.ph === 'acidophile',
		category: TFGRecipeCategories.MICROBIAL_BIOREACTOR,
		build: (m, id) => event.recipes.tfg.bioreactor(id)
			.itemInputs('gtceu:crushed_chalcopyrite_ore')
			.chancedInput(m.culture(1), m.consumeChance)
			.itemOutputs('2x gtceu:copper_dust')
			.duration(20 * 20)
			.EUt(GTValues.VA[GTValues.IV])
	})

	//#endregion
}
