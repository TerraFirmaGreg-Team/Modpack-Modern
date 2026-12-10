"use strict";

/**
 * This file is for recipes related to soups, sauces, stews, stocks, porridge, etc.
 */
function registerTFGSoupFoodRecipes(event) {

	//#region Soups

	/**
	 * Generic Soup Types
	 * 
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
				food.hunger(4).water(20).saturation(soup.multi).decayModifier(Math.round((3.5 / soup.multi) * 10) / 10).warming(8 * soup.multi)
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

	// Bisque
	const bisqueMulti = 1.6;
	let bisqueISPOutput = TFC.isp.of('3x tfg:food/bisque').simpleModifier('tfg:add_bowl').meal(
		(food) => {
			food.hunger(4).water(20).saturation(bisqueMulti).decayModifier(Math.round((3.5 / bisqueMulti) * 10) / 10).warming(8 * bisqueMulti)
				.vegetables(0.25).protein(0.25).dairy(0.25).fulfilling(3)
		},
		[(base) => {
			base
			.nutrientModifier(0.85 * bisqueMulti)
			.saturationModifier(0.85 * bisqueMulti)
			.waterModifier(0.85)
		}]
	);

	global.TFGPotRecipes(event, 'bisque')
		.itemInputs('2x tfc:food/cooked_shellfish', '#tfc:foods/vegetables', 'firmalife:food/tomato_sauce')
		.fluidInputs('tfg:seafood_stock 250', 'firmalife:cream 250')
		.itemOutputs(bisqueISPOutput)
		.catalyst('3x #tfc:bowls')
		.tool('tfg:ladle')
		.duration(500)
		.temperature(300);

	global.processorRecipe(event, 'bisque', 500, 8, {
		circuit: 21,
		itemInputs: [
			'3x #tfc:bowls',
			'2x tfc:food/cooked_shellfish',
			'#tfc:foods/vegetables',
			'firmalife:food/tomato_sauce'
		],
		fluidInputs: ['tfg:seafood_stock 250', 'firmalife:cream 250'],
		itemOutputs: ['3x tfg:food/bisque'],
		itemOutputProvider: bisqueISPOutput
	});

	// Fisherman's Stew
	const fishStewMulti = 1.6;
	let fishStewISPOutput = TFC.isp.of('3x tfg:food/fishermans_stew').simpleModifier('tfg:add_bowl').meal(
		(food) => {
			food.hunger(4).water(20).saturation(fishStewMulti).decayModifier(Math.round((3.5 / fishStewMulti) * 10) / 10).warming(8 * fishStewMulti)
				.vegetables(0.25).protein(0.25).dairy(0.5).quenching(6)
		},
		[(base) => {
			base
			.nutrientModifier(0.85 * fishStewMulti)
			.saturationModifier(0.85 * fishStewMulti)
			.waterModifier(0.85)
		}]
	);

	global.TFGPotRecipes(event, 'fishermans_stew')
		.itemInputs('2x #minecraft:fishes', '#tfc:foods/vegetables', '#tfg:foods/spices/herbs', 'firmalife:food/butter', '#tfc:foods/flour')
		.fluidInputs('tfg:seafood_stock 250', 'firmalife:coconut_milk 100')
		.itemOutputs(fishStewISPOutput)
		.catalyst('3x #tfc:bowls')
		.tool('tfg:ladle')
		.duration(500)
		.temperature(300);

	global.processorRecipe(event, 'fishermans_stew', 500, 8, {
		circuit: 21,
		itemInputs: [
			'3x #tfc:bowls',
			'2x #minecraft:fishes',
			'#tfc:foods/vegetables',
			'#tfg:foods/spices/herbs',
			'firmalife:food/butter',
			'#tfc:foods/flour'
		],
		fluidInputs: ['tfg:seafood_stock 250', 'firmalife:coconut_milk 100'],
		itemOutputs: ['3x tfg:food/fishermans_stew'],
		itemOutputProvider: fishStewISPOutput
	});

	// Borscht
	const borschtMulti = 1.5;
	let borschtISPOutput = TFC.isp.of('3x tfg:food/borscht').simpleModifier('tfg:add_bowl').meal(
		(food) => {
			food.hunger(4).water(20).saturation(borschtMulti).decayModifier(Math.round((3.5 / borschtMulti) * 10) / 10).warming(8 * borschtMulti)
				.vegetables(0.25).protein(0.25).bolstering(3)
		},
		[(base) => {
			base
			.nutrientModifier(0.85 * borschtMulti)
			.saturationModifier(0.85 * borschtMulti)
			.waterModifier(0.85)
		}]
	);

	global.TFGPotRecipes(event, 'borscht')
		.itemInputs('2x #tfc:foods/usable_in_soup', '2x tfc:food/beet', 'tfg:spice/bay_leaf')
		.fluidInputs('tfg:rich_stock 250')
		.itemOutputs(borschtISPOutput)
		.catalyst('3x #tfc:bowls')
		.tool('firmalife:spoon')
		.duration(500)
		.temperature(300);

	global.processorRecipe(event, 'borscht', 500, 8, {
		circuit: 22,
		itemInputs: [
			'3x #tfc:bowls',
			'2x #tfc:foods/usable_in_soup', '2x tfc:food/beet', 'tfg:spice/bay_leaf'
		],
		fluidInputs: ['tfg:rich_stock 250'],
		itemOutputs: ['3x tfg:food/borscht'],
		itemOutputProvider: borschtISPOutput
	});

	// Cold Borscht
	const coldBorschtMulti = 1.6;
	let coldBorschtISPOutput = TFC.isp.of('3x tfg:food/cold_borscht').simpleModifier('tfg:add_bowl').meal(
		(food) => {
			food.hunger(4).water(20).saturation(coldBorschtMulti).decayModifier(Math.round((3.5 / coldBorschtMulti) * 10) / 10).cooling(8 * coldBorschtMulti)
				.vegetables(0.25).protein(0.25).bolstering(3)
		},
		[(base) => {
			base
			.nutrientModifier(0.85 * coldBorschtMulti)
			.saturationModifier(0.85 * coldBorschtMulti)
			.waterModifier(0.85)
		}]
	);

	global.TFGPotRecipes(event, 'cold_borscht')
		.itemInputs('2x tfc:food/beet', 'tfg:cucumber_product', 'tfg:food/yogurt', 'tfc:food/boiled_egg')
		.fluidInputs('tfg:light_stock 250', 'tfc:vinegar 50')
		.itemOutputs(coldBorschtISPOutput, 'tfc:empty_jar')
		.catalyst('3x #tfc:bowls')
		.tool('firmalife:spoon')
		.duration(500)
		.temperature(300);

	global.processorRecipe(event, 'cold_borscht', 500, 8, {
		circuit: 22,
		itemInputs: [
			'3x #tfc:bowls',
			'2x #tfc:foods/usable_in_soup', '2x tfc:food/beet', 'tfg:spice/bay_leaf'
		],
		fluidInputs: ['tfg:light_stock 250', 'tfc:vinegar 50'],
		itemOutputs: ['3x tfg:food/cold_borscht', 'tfc:empty_jar'],
		itemOutputProvider: coldBorschtISPOutput
	});

	// Chowder
	const chowderMulti = 1.5;
	let chowderISPOutput = TFC.isp.of('3x tfg:food/chowder').simpleModifier('tfg:add_bowl').meal(
		(food) => {
			food.hunger(4).water(20).saturation(chowderMulti).decayModifier(Math.round((3.5 / chowderMulti) * 10) / 10).warming(8 * chowderMulti)
				.dairy(0.5).hearty(3)
		},
		[(base) => {
			base
			.nutrientModifier(0.85 * chowderMulti)
			.saturationModifier(0.85 * chowderMulti)
			.waterModifier(0.85)
		}]
	);

	global.TFGPotRecipes(event, 'chowder')
		.itemInputs('3x #tfg:foods/usable_in_savory_pie', 'firmalife:food/butter', '#tfc:foods/flour')
		.fluidInputs('#tfc:milks 250')
		.itemOutputs(chowderISPOutput)
		.catalyst('3x #tfc:bowls')
		.tool('tfg:ladle')
		.duration(500)
		.temperature(300);

	global.processorRecipe(event, 'chowder', 500, 8, {
		circuit: 21,
		itemInputs: [
			'3x #tfc:bowls',
			'3x #tfg:foods/usable_in_savory_pie', 'firmalife:food/butter', '#tfc:foods/flour'
		],
		fluidInputs: ['#tfc:milks 250'],
		itemOutputs: ['3x tfg:food/chowder'],
		itemOutputProvider: chowderISPOutput
	});

	// French Onion Soup
	const frenchOnionSoupMulti = 1.5;
	let frenchOnionSoupISPOutput = TFC.isp.of('3x tfg:food/french_onion_soup').simpleModifier('tfg:add_bowl').meal(
		(food) => {
			food.hunger(4).water(20).saturation(frenchOnionSoupMulti).decayModifier(Math.round((3.5 / frenchOnionSoupMulti) * 10) / 10).warming(8 * frenchOnionSoupMulti)
				.vegetables(0.25).protein(0.25).fulfilling(4)
		},
		[(base) => {
			base
			.nutrientModifier(0.85 * frenchOnionSoupMulti)
			.saturationModifier(0.85 * frenchOnionSoupMulti)
			.waterModifier(0.85)
		}]
	);

	global.TFGPotRecipes(event, 'french_onion_soup')
		.itemInputs('3x tfc:food/onion', 'firmalife:food/butter', '2x firmalife:food/toast', 'tfg:spice/bay_leaf', '#tfg:foods/cheeses')
		.fluidInputs('firmalife:white_wine 50', 'tfg:rich_stock 250')
		.itemOutputs(frenchOnionSoupISPOutput)
		.catalyst('3x #tfc:bowls')
		.tool('tfg:ladle')
		.duration(500)
		.temperature(300);

	global.processorRecipe(event, 'french_onion_soup', 500, 8, {
		circuit: 21,
		itemInputs: [
			'3x #tfc:bowls',
			'3x tfc:food/onion', 'firmalife:food/butter', '2x firmalife:food/toast', 'tfg:spice/bay_leaf', '#tfg:foods/cheeses'
		],
		fluidInputs: ['firmalife:white_wine 50', 'tfg:rich_stock 250'],
		itemOutputs: ['3x tfg:food/french_onion_soup'],
		itemOutputProvider: frenchOnionSoupISPOutput
	});

	// Moqueca
	const moquecaMulti = 1.5;
	let moquecaISPOutput = TFC.isp.of('3x tfg:food/moqueca').simpleModifier('tfg:add_bowl').meal(
		(food) => {
			food.hunger(4).water(20).saturation(moquecaMulti).decayModifier(Math.round((3.5 / moquecaMulti) * 10) / 10).warming(8 * moquecaMulti)
				.dairy(1.0).hearty(3).quenching(6)
		},
		[(base) => {
			base
			.nutrientModifier(0.85 * moquecaMulti)
			.saturationModifier(0.85 * moquecaMulti)
			.waterModifier(0.85)
		}]
	);

	global.TFGPotRecipes(event, 'moqueca')
		.itemInputs('5x #tfg:foods/usable_in_moqueca', 'tfg:spice/cilantro_leaves')
		.fluidInputs('tfg:palm_oil 50', 'firmalife:coconut_milk 250')
		.itemOutputs(moquecaISPOutput)
		.catalyst('3x #tfc:bowls')
		.tool('tfg:ladle')
		.duration(500)
		.temperature(300);

	global.processorRecipe(event, 'moqueca', 500, 8, {
		circuit: 21,
		itemInputs: [
			'3x #tfc:bowls',
			'5x #tfg:foods/usable_in_moqueca', 'tfg:spice/cilantro_leaves'
		],
		fluidInputs: ['tfg:palm_oil 50', 'firmalife:coconut_milk 250'],
		itemOutputs: ['3x tfg:food/moqueca'],
		itemOutputProvider: moquecaISPOutput
	});

	// Miso Soup
	const misoSoupMulti = 1.4;
	let misoSoupISPOutput = TFC.isp.of('3x tfg:food/miso_soup').simpleModifier('tfg:add_bowl').meal(
		(food) => {
			food.hunger(4).water(20).saturation(misoSoupMulti).decayModifier(Math.round((2.0 / misoSoupMulti) * 10) / 10).warming(8 * misoSoupMulti)
				.vegetables(0.75).protein(1.25)
		},
		[(base) => {
			base
			.nutrientModifier(0.85 * misoSoupMulti)
			.saturationModifier(0.85 * misoSoupMulti)
			.waterModifier(0.85)
		}]
	);

	global.TFGPotRecipes(event, 'miso_soup')
		.itemInputs('3x #tfg:foods/usable_in_miso_soup', '2x firmalife:food/soybean_paste')
		.fluidInputs('tfg:seafood_stock 250')
		.itemOutputs(misoSoupISPOutput)
		.catalyst('3x #tfc:bowls')
		.tool('firmalife:spoon')
		.duration(500)
		.temperature(300);

	global.processorRecipe(event, 'miso_soup', 500, 8, {
		circuit: 22,
		itemInputs: [
			'3x #tfc:bowls',
			'4x #tfg:foods/usable_in_miso_soup', 'firmalife:food/soybean_paste'
		],
		fluidInputs: ['tfg:seafood_stock 250'],
		itemOutputs: ['3x tfg:food/miso_soup'],
		itemOutputProvider: misoSoupISPOutput
	});

	// Egg Drop Soup
	const eggDropSoupMulti = 1.4;
	let eggDropSoupISPOutput = TFC.isp.of('3x tfg:food/egg_drop_soup').simpleModifier('tfg:add_bowl').meal(
		(food) => {
			food.hunger(4).water(20).saturation(eggDropSoupMulti).decayModifier(Math.round((2.0 / eggDropSoupMulti) * 10) / 10).warming(8 * eggDropSoupMulti)
				.vegetables(0.25).protein(0.25)
		},
		[(base) => {
			base
			.nutrientModifier(0.85 * eggDropSoupMulti)
			.saturationModifier(0.85 * eggDropSoupMulti)
			.waterModifier(0.85)
		}]
	);

	global.TFGPotRecipes(event, 'egg_drop_soup')
		.itemInputs('3x #tfg:foods/usable_in_miso_soup', '1x tfg:food/jar_of_eggs')
		.fluidInputs('tfg:light_stock 250')
		.itemOutputs(eggDropSoupISPOutput, 'tfc:empty_jar')
		.catalyst('3x #tfc:bowls')
		.tool('firmalife:spoon')
		.duration(500)
		.temperature(300);

	global.processorRecipe(event, 'egg_drop_soup', 500, 8, {
		circuit: 22,
		itemInputs: [
			'3x #tfc:bowls',
			'3x #tfg:foods/usable_in_miso_soup', '1x tfg:food/jar_of_eggs'
		],
		fluidInputs: ['tfg:light_stock 250'],
		itemOutputs: ['3x tfg:food/egg_drop_soup', 'tfc:empty_jar'],
		itemOutputProvider: eggDropSoupISPOutput
	});

	// Egg Noodle Soup
	const eggNoodleSoupMulti = 1.5;
	let eggNoodleSoupISPOutput = TFC.isp.of('3x tfg:food/egg_noodle_soup').simpleModifier('tfg:add_bowl').meal(
		(food) => {
			food.hunger(4).water(20).saturation(eggNoodleSoupMulti).decayModifier(Math.round((3.5 / eggNoodleSoupMulti) * 10) / 10).warming(8 * eggNoodleSoupMulti)
				.vegetables(0.25).protein(0.25).hearty(3)
		},
		[(base) => {
			base
			.nutrientModifier(0.85 * eggNoodleSoupMulti)
			.saturationModifier(0.85 * eggNoodleSoupMulti)
			.waterModifier(0.85)
		}]
	);

	global.TFGPotRecipes(event, 'egg_noodle_soup')
		.itemInputs('4x #tfg:foods/usable_in_egg_noodle_soup', 'firmalife:food/raw_egg_noodles', 'tfg:spice/bay_leaf')
		.fluidInputs('tfg:light_stock 250')
		.itemOutputs(eggNoodleSoupISPOutput)
		.catalyst('3x #tfc:bowls')
		.tool('firmalife:spoon')
		.duration(500)
		.temperature(300);

	global.processorRecipe(event, 'egg_noodle_soup', 500, 8, {
		circuit: 22,
		itemInputs: [
			'3x #tfc:bowls',
			'4x #tfg:foods/usable_in_egg_noodle_soup', 'firmalife:food/raw_egg_noodles', 'tfg:spice/bay_leaf'
		],
		fluidInputs: ['tfg:light_stock 250'],
		itemOutputs: ['3x tfg:food/egg_noodle_soup'],
		itemOutputProvider: eggNoodleSoupISPOutput
	});

	// Chili
	const chiliMulti = 1.5;
	let chiliISPOutput = TFC.isp.of('3x tfg:food/chili').simpleModifier('tfg:add_bowl').meal(
		(food) => {
			food.hunger(4).water(20).saturation(chiliMulti).decayModifier(Math.round((3.5 / chiliMulti) * 10) / 10).warming(8 * chiliMulti)
				.vegetables(0.25).protein(0.25).bolstering(4)
		},
		[(base) => {
			base
			.nutrientModifier(0.85 * chiliMulti)
			.saturationModifier(0.85 * chiliMulti)
			.waterModifier(0.85)
		}]
	);

	global.TFGPotRecipes(event, 'chili')
		.itemInputs('3x #tfg:foods/usable_in_savory_pie', 'tfg:food/cooked_beans', 'firmalife:food/tomato_sauce', '2x #tfg:spices')
		.fluidInputs('tfg:rich_stock 250')
		.itemOutputs(chiliISPOutput)
		.catalyst('3x #tfc:bowls')
		.tool('firmalife:spoon')
		.duration(500)
		.temperature(300);

	global.processorRecipe(event, 'chili', 500, 8, {
		circuit: 22,
		itemInputs: [
			'3x #tfc:bowls',
			'3x #tfg:foods/usable_in_savory_pie', 'tfg:food/cooked_beans', 'firmalife:food/tomato_sauce', '2x #tfg:spices'
		],
		fluidInputs: ['tfg:rich_stock 250'],
		itemOutputs: ['3x tfg:food/chili'],
		itemOutputProvider: chiliISPOutput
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
	//#region Curry

    // Curry Roux
	global.TFGPotRecipes(event, 'curry_roux')
		.itemInputs('beneath:ghost_pepper', 'tfg:spice/cardamom_pods', 'tfg:spice/cumin_seeds', 'gtceu:small_salt_dust', 'firmalife:food/butter', '#tfc:foods/flour')
		.fluidInputs('#tfg:clean_water 500')
		.itemOutputs(TFC.isp.of('3x tfg:food/curry_roux').resetFood())
		.catalyst(['tfc:ceramic/ingot_mold', 'tfc:ceramic/fire_ingot_mold', 'gtceu:ingot_casting_mold'])
		.catalystChance(0)
		.duration(500)
		.temperature(300);

	global.processorRecipe(event, 'curry_roux', 500, 8, {
		notConsumable: ['tfc:ceramic/ingot_mold', 'tfc:ceramic/fire_ingot_mold', 'gtceu:ingot_casting_mold'],
		itemInputs: [
			'beneath:ghost_pepper', 'tfg:spice/cardamom_pods', 'tfg:spice/cumin_seeds', 'gtceu:small_salt_dust', 'firmalife:food/butter', '#tfc:foods/flour'
		],
		fluidInputs: ['#tfg:clean_water 500'],
		itemOutputs: ['3x tfg:food/curry_roux'],
		itemOutputProvider: TFC.isp.of('3x tfg:food/curry_roux').resetFood()
	});

	// Rice Curry
	const curryBases = ['water', 'stock', 'coconut'];
	const riceCurryMulti = 1.2;
	curryBases.forEach(base => {
		// Base Fluid
		let curryFluid = '#tfg:clean_water 250'
		if (base === 'stock') {
			curryFluid = '#tfg:stocks 250'
		}
		if (base === 'coconut') {
			curryFluid = 'firmalife:coconut_milk 250'
		}

		// ISP
		let riceCurryISPOutput = TFC.isp.of('3x tfg:food/rice_curry').simpleModifier('tfg:add_bowl').meal(
			(food) => {
				food.hunger(4).water(10).saturation(riceCurryMulti).decayModifier(Math.round((3.5 / riceCurryMulti) * 10) / 10).warming(8 * riceCurryMulti)
				if (base === 'stock') {
					food.vegetables(0.2).protein(0.2)
				}
				if (base === 'coconut') {
					food.dairy(0.2)
				}
			},
			[(roux) => {
				roux.ingredient('tfg:food/curry_roux')
				.nutrientModifier(0.75 * riceCurryMulti)
				.saturationModifier(0.75 * riceCurryMulti)
				.waterModifier(0.75)
			},(base) => {
				base
				.nutrientModifier(0.4 * riceCurryMulti)
				.saturationModifier(0.4 * riceCurryMulti)
				.waterModifier(0.4)
			}]
		);

		// Recipes
		global.TFGPotRecipes(event, `rice_curry/${base}`)
			.itemInputs('3x #tfg:foods/usable_in_curry', 'tfg:food/curry_roux', 'tfc:food/cooked_rice')
			.fluidInputs(curryFluid)
			.itemOutputs(riceCurryISPOutput)
			.catalyst('3x #tfc:bowls')
			.tool('tfg:spoon')
			.duration(400)
			.temperature(300);

		global.processorRecipe(event, `rice_curry/${base}`, 400, 8, {
			circuit: 21,
			itemInputs: [
				'3x #tfc:bowls',
				'3x #tfg:foods/usable_in_curry', 'tfg:food/curry_roux', 'tfc:food/cooked_rice'
			],
			fluidInputs: [curryFluid],
			itemOutputs: ['3x tfg:food/rice_curry'],
			itemOutputProvider: riceCurryISPOutput
		});
	})

	//#endregion
    //#region Stocks/Broths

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

	// Ramen Broth
    global.generateMealFoodRecipes(event, [
			'2x #forge:mushrooms',
			'tfc:food/onion',
			'2x #forge:bones'
		], null, ['#tfg:stocks 1000', '#tfg:clean_water 1000'], 'tfg:ramen_broth 2000',
		null, true, true, null, null, 800
	);

	// Pho Broth
    global.generateMealFoodRecipes(event, [
			'2x #tfg:foods/spices',
			'tfc:food/onion',
			'#tfc:sweetener',
			'2x #forge:bones'
		], null, ['#tfg:stocks 1000', '#tfg:clean_water 1000'], 'tfg:pho_broth 2000',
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