"use strict";

/**
 * This file is for recipes related to soups, sauces, stews, stocks, porridge, etc.
 */
function registerTFGSoupFoodRecipes(event) {

	//#region Soups

	/**
	 * Object array of `{soup type, fluid, multiplier, portion ingredients}`
	 * @type {{String, Fluid, Number, Item[]}[]}
	 */
	const soupTypes = [
		{type: 'clear_soup', base: '#tfg:clean_water 250', multi: 1},
		{type: 'light_soup', base: 'tfg:light_stock 250', multi: 1.4, bonus: ['#tfc:foods/dairy', '#tfc:foods/vegetables']},
		{type: 'rich_soup', base: 'tfg:rich_stock 250', multi: 1.4, bonus: ['#tfc:foods/meats', '#tfc:foods/vegetables']},
		{type: 'cream_soup', base: 'firmalife:cream 250', multi: 1.2, bonus: ['#tfc:foods/fruits', '#tfc:foods/dairy']}
	];

	soupTypes.forEach((soup, i) => {
		// Ingredient Portion Modifiers
		const portionConsumers = (soup.bonus || []).map((tag) => (a) => {
			a
			.ingredient(Ingredient.of(tag))
			.nutrientModifier(0.85 * soup.multi)
			.saturationModifier(0.85 * soup.multi)
			.waterModifier(0.85)
		}).concat([
			(base) => {
				base
				.nutrientModifier(0.6 * soup.multi)
				.saturationModifier(0.6 * soup.multi)
				.waterModifier(0.6)
			}
		]);

		let ispOutput = TFC.isp.of(`3x tfg:food/${soup.type}`).simpleModifier('tfg:add_bowl').meal(
			(food) => {
				food.hunger(4).water(1).saturation(1 * soup.multi).decayModifier(Math.round((3.5 / soup.multi) * 10) / 10).warming(8 * soup.multi)
				if (soup.type === 'light_soup' || soup.type === 'rich_soup') {
					food.vegetables(0.2).protein(0.2).hearty(2)
				}
				if (soup.type === 'cream_soup') {
					food.dairy(0.2).rejuvenating(1)
				}
			},
			portionConsumers
		)

		// Pot
		global.TFGPotRecipes(event, soup.type)
			.itemInputs('5x #tfc:foods/usable_in_soup')
			.fluidInputs(soup.base)
			.itemOutputs(ispOutput)
			.catalyst('3x #tfc:bowls')
			.tool('tfg:ladle')
			.duration(500)
			.temperature(300);

		// Processor 
		global.processorRecipe(event, soup.type, 500, 8, {
			circuit: 20,
			itemInputs: [
				'3x #tfc:bowls',
				'5x #tfc:foods/usable_in_soup'
			],
			fluidInputs: [soup.base],
			itemOutputs: [`3x tfg:food/${soup.type}`],
			itemOutputProvider: ispOutput
    	});
	});

	//#endregion
	//#region Slops and Sludges

    // Oatmeal
	global.generateMealFoodRecipes(event, [
			'tfc:food/oat_grain',
			'3x #tfg:foods/usable_in_oatmeal',
			'#tfc:sweetener'
		], '4x #tfc:bowls', '#tfc:milks 1000', null, '4x tfg:food/oatmeal',
		true, true,
		TFC.isp.of('4x tfg:food/oatmeal').simpleModifier('tfg:add_bowl').meal(
			(food) => food.hunger(4).water(5).saturation(1).decayModifier(1.4).grain(0.8).dairy(1.5),
			[(portion) => portion.nutrientModifier(0.7).saturationModifier(0.7)]
	));

	//#endregion
    //#region Stocks

    // Rich Stock
    global.generateMealFoodRecipes(event, [
			'#tfg:foods/makes_rich_stock',
			'#tfc:foods/vegetables',
			'#forge:bones',
			'gtceu:small_salt_dust',
			'tfg:spice/bay_leaf'
		], null, '#tfg:clean_water 1000', 'tfg:rich_stock 1000',
		null, true, true, null, null, 800
	);

	// Light Stock
    global.generateMealFoodRecipes(event, [
			'#tfg:foods/makes_light_stock',
			'#tfc:foods/vegetables',
			'#forge:bones',
			'gtceu:small_salt_dust',
			'firmalife:spice/basil_leaves'
		], null, '#tfg:clean_water 1000', 'tfg:light_stock 1000',
		null, true, true, null, null, 800
	);

	// Seafood Stock
    global.generateMealFoodRecipes(event, [
			'#tfg:foods/makes_seafood_stock',
			'#tfc:foods/vegetables',
			'#forge:bones',
			'gtceu:small_salt_dust',
			'tfg:spice/cilantro_leaves'
		], null, '#tfg:clean_water 1000', 'tfg:seafood_stock 1000',
		null, true, true, null, null, 800
	);

    //#endregion
    //#region Sauces

	// Brown Gravy
    global.generateMealFoodRecipes(event, [
			'#tfc:foods/flour',
			'firmalife:food/butter',
			'tfg:spice/allspice'
		], null, ['tfg:light_stock 1000', 'tfg:rich_stock 1000'], 'tfg:brown_gravy 2000',
		null, true, true, null, null, 300
	);

    //#endregion

};