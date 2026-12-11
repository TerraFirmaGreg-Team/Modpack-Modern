// priority: 0
"use strict";

/**
 * 
 * @param {Internal.RecipesEventJS} event 
 */
const registerMineColoniesRecipes = (event) => {
	if (Platform.isLoaded('minecolonies') && Platform.isLoaded('terrafirmacolonies')) {

		// Remove broken default recipes
		event.remove({ output: 'minecolonies:blockhutbuilder' })
		event.remove({ output: 'minecolonies:blockminecoloniesrack' })
		event.remove({ output: 'minecolonies:blockhutflorist' })

		// Builder's Hut
		event.shaped(
			Item.of('minecolonies:blockhutbuilder'),
			[
				'AB',
				'AC'
			], {
			A: '#minecraft:logs',
			B: 'structurize:sceptergold',
			C: 'gtceu:stone_hammer'
		}).keepIngredient('structurize:sceptergold').consumeIngredient('gtceu:stone_hammer')

		// Rack
		event.shaped(
			Item.of('minecolonies:blockminecoloniesrack'),
			[
				'ABA',
				'BCB',
				'ABA'
			], {
			A: 'gtceu:wrought_iron_rod',
			B: '#minecraft:planks',
			C: 'structurize:sceptergold'
		}).keepIngredient('structurize:sceptergold')

		// Flower Shop
		event.shaped(
			Item.of('minecolonies:blockhutflorist'),
			[
				'ACA',
				'BBB',
				'AAA'
			], {
			A: '#minecraft:planks',
			B: 'minecraft:flower_pot',
			C: 'structurize:sceptergold'
		}).keepIngredient('structurize:sceptergold')
	}
}
