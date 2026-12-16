"use strict";

/**
 * This file is for recipes related to pizzas and pasta/noodle dishes.
 */
function registerTFGPizzaAndPastaFoodRecipes(event) {

	//#region Pizza

	// Raw Pizza
	for (let i = 0; i <= 2; i++) {
		let itemInputs = [`firmalife:food/pizza_dough`, `firmalife:food/tomato_sauce`, `firmalife:food/shredded_cheese`];

		if (i !== 0) {
			itemInputs.push(`${i}x #firmalife:foods/pizza_ingredients`)
		}

		global.generateMixingFoodRecipes(event, itemInputs, null, null, 'firmalife:food/raw_pizza', true, false, true, i + 1,
			TFC.isp.of('firmalife:food/raw_pizza').meal(
		 		(food) => food.hunger(4).saturation(1).grain(1).dairy(0.25).decayModifier(4.5),
		 		[(portion) => portion.nutrientModifier(0.8).waterModifier(0.8).saturationModifier(0.8)]
		 	),
			`raw_pizza_${i + 1}`
		);
	};

	// Pizza Dough
	global.generateMixingFoodRecipes(event, 
		['firmalife:spice/basil_leaves', '#tfc:foods/dough', 'gtceu:small_salt_dust'], '#firmalife:oils 100', null, '4x firmalife:food/pizza_dough', 
		false, true, true, null,
	);

	// Cooking Pizza
	global.generateFoodCookingRecipes(event, 'firmalife:food/raw_pizza', 'firmalife:food/cooked_pizza', true, false, true, null, true);

	//#endregion
	//#region Noodles

	// Egg Noodles
	event.recipes.tfg.copper_pot()
		.itemInputs('firmalife:food/hardtack_dough', '#forge:eggs')
		.fluidInputs('#tfc:milks 500')
		.itemOutputs(TFC.isp.of('2x firmalife:food/raw_egg_noodles').copyOldestFood())
		.catalyst('gtceu:wire_extruder_mold', 0)
		.duration(400)
		.attachment('press', x => x)
		.id('tfg:copper_pot/raw_egg_noodles');

	global.processorRecipe(event, 'egg_noodles', 50, 8, {
		notConsumable: ['gtceu:wire_extruder_mold'],
		itemInputs: ['firmalife:food/hardtack_dough', '#forge:eggs'],
		fluidInputs: ['#tfc:milks 500'],
		itemOutputs: ['2x firmalife:food/raw_egg_noodles'],
		itemOutputProvider: TFC.isp.of('2x firmalife:food/raw_egg_noodles').copyOldestFood()
	});

	// Rice Noodles
	event.recipes.tfg.copper_pot()
		.itemInputs('gtceu:small_salt_dust', 'tfc:food/rice_dough', 'tfc:food/maize_flour')
		.fluidInputs('#tfc:milks 500')
		.itemOutputs(TFC.isp.of('2x firmalife:food/raw_rice_noodles').copyOldestFood())
		.catalyst('gtceu:wire_extruder_mold', 0)
		.duration(400)
		.attachment('press', x => x)
		.id('tfg:copper_pot/raw_rice_noodles');

	global.processorRecipe(event, `rice_noodles`, 50, 8, {
		notConsumable: ['gtceu:wire_extruder_mold'],
		itemInputs: ['tfc:food/rice_dough', 'tfc:food/maize_flour', 'gtceu:small_salt_dust'],
		fluidInputs: ['#tfc:milks 500'],
		itemOutputs: ['2x firmalife:food/raw_rice_noodles'],
		itemOutputProvider: TFC.isp.of('2x firmalife:food/raw_rice_noodles').copyOldestFood()
	});

	// Alkali Noodles
	event.recipes.tfg.copper_pot()
		.itemInputs('tfc:food/wheat_dough', 'gtceu:small_salt_dust')
		.fluidInputs('tfc:lye 200')
		.itemOutputs(TFC.isp.of('2x tfg:food/raw_alkali_noodles').copyOldestFood())
		.catalyst('gtceu:wire_extruder_mold', 0)
		.duration(400)
		.attachment('press', x => x)
		.id('tfg:copper_pot/raw_alkali_noodles');

	global.processorRecipe(event, 'raw_alkali_noodles', 50, 8, {
		notConsumable: ['gtceu:wire_extruder_mold'],
		itemInputs: ['tfc:food/wheat_dough', 'gtceu:small_salt_dust'],
		fluidInputs: ['tfc:lye 200'],
		itemOutputs: ['2x tfg:food/raw_alkali_noodles'],
		itemOutputProvider: TFC.isp.of('2x tfg:food/raw_alkali_noodles').copyOldestFood()
	});
	
	global.generateWaterBoilingFoodRecipes(event, 'firmalife:food/raw_egg_noodles', 'firmalife:food/cooked_pasta', true, true, true)
	global.generateWaterBoilingFoodRecipes(event, 'firmalife:food/raw_rice_noodles', 'firmalife:food/cooked_rice_noodles', true, true, true)

	//#endregion
	//#region Noodle Soups

	// Pho
	const phoMulti = 1.7;
	let phoISPOutput = TFC.isp.of('3x tfg:food/pho').simpleModifier('tfg:add_bowl').meal(
		(food) => {
			food.hunger(4).water(20).saturation(phoMulti).decayModifier(Math.round((3.5 / phoMulti) * 10) / 10).warming(8 * phoMulti)
				.vegetables(1).protein(1).fulfilling(5)
		},
		[(base) => {
			base
			.nutrientModifier(0.85 * phoMulti)
			.saturationModifier(0.85 * phoMulti)
			.waterModifier(0.85)
		}]
	);

	global.TFGPotRecipes(event, 'pho')
		.itemInputs('5x #tfg:foods/usable_in_pho', 'firmalife:spice/basil_leaves', 'firmalife:food/raw_rice_noodles')
		.fluidInputs('tfg:pho_broth 250')
		.itemOutputs(phoISPOutput)
		.catalyst('3x #tfc:bowls')
		.tool('tfg:ladle')
		.duration(500)
		.temperature(300);

	global.processorRecipe(event, 'pho', 500, 8, {
		circuit: 21,
		itemInputs: [
			'3x #tfc:bowls',
			'5x #tfg:foods/usable_in_pho', 'firmalife:spice/basil_leaves', 'firmalife:food/raw_rice_noodles'
		],
		fluidInputs: ['tfg:pho_broth 250'],
		itemOutputs: ['3x tfg:food/pho'],
		itemOutputProvider: phoISPOutput
	});

	// Ramen
	const ramenMulti = 1.7;
	let ramenISPOutput = TFC.isp.of('3x tfg:food/ramen').simpleModifier('tfg:add_bowl').meal(
		(food) => {
			food.hunger(4).water(20).saturation(ramenMulti).decayModifier(Math.round((3.5 / ramenMulti) * 10) / 10).warming(8 * ramenMulti)
				.vegetables(1).protein(1).fulfilling(5)
		},
		[(base) => {
			base
			.nutrientModifier(0.85 * ramenMulti)
			.saturationModifier(0.85 * ramenMulti)
			.waterModifier(0.85)
		}]
	);

	global.TFGPotRecipes(event, 'ramen')
		.itemInputs('5x #tfg:foods/usable_in_ramen', 'tfg:food/raw_alkali_noodles')
		.fluidInputs('tfg:ramen_broth 250')
		.itemOutputs(ramenISPOutput)
		.catalyst('3x #tfc:bowls')
		.tool('tfg:ladle')
		.duration(500)
		.temperature(300);

	global.processorRecipe(event, 'ramen', 500, 8, {
		circuit: 21,
		itemInputs: [
			'3x #tfc:bowls',
			'5x #tfg:foods/usable_in_ramen', 'tfg:food/raw_alkali_noodles'
		],
		fluidInputs: ['tfg:ramen_broth 250'],
		itemOutputs: ['3x tfg:food/ramen'],
		itemOutputProvider: ramenISPOutput
	});

	//#endregion
	//#region Pasta

	// Instant Mac
	global.processorRecipe(event, 'raw_instant_mac', 20 * 10, GTValues.VA[GTValues.LV], {
		itemInputs: ['firmalife:food/raw_egg_noodles', '#tfg:foods/cheeses', '2x create:cardboard'],
		itemOutputs: ['2x tfg:food/raw_instant_mac'],
		fluidInputs: ['gtceu:polyethylene 100'],
		itemOutputProvider: TFC.isp.of('2x tfg:food/raw_instant_mac').copyFood()
	});

	global.generateFluidBoilingFoodRecipes(event, '#tfc:milks', 200, 'tfg:food/raw_instant_mac', 'tfg:food/cooked_instant_mac');

	// Lasagna
	global.processorRecipe(event, 'raw_lasagna', 60, 8, {
		itemInputs: ['2x firmalife:food/raw_egg_noodles', 'firmalife:food/tomato_sauce', '#firmalife:foods/cooked_meats_and_substitutes', '2x tfg:spice/oregano_leaves'],
		itemOutputs: ['firmalife:food/raw_lasagna'],
		itemOutputProvider: TFC.isp.of('firmalife:food/raw_lasagna').firmaLifeCopyDynamicFood()
	});
	
	event.replaceInput({id: 'firmalife:crafting/lasagna'},'firmalife:plant/oregano','tfg:spice/oregano_leaves');

	//#endregion
	//#region Ingredients
	global.processorRecipe(event, 'pasta_with_tomato_sauce', 60, 8, {
		itemInputs: ['firmalife:food/cooked_pasta', 'firmalife:food/tomato_sauce'],
		itemOutputs: ['firmalife:food/pasta_with_tomato_sauce'],
		itemOutputProvider: TFC.isp.of('firmalife:food/pasta_with_tomato_sauce').meal(
		 		(food) => food.hunger(4).saturation(4).decayModifier(4.5),
		 		[(portion) => portion.nutrientModifier(0.8).waterModifier(0.8).saturationModifier(0.8)]
		 	)
	});

	global.generateMealFoodRecipes(event,
		['tfc:food/tomato', 'gtceu:small_salt_dust', 'tfc:food/garlic'],
		null, '#tfg:clean_water 200', null, '5x firmalife:food/tomato_sauce');
	
	global.generateMealFoodRecipes(event,
		['firmalife:food/tomato_sauce_mix'],
		null, '#tfg:clean_water 200', null, 'firmalife:food/tomato_sauce');

	//#endregion
};