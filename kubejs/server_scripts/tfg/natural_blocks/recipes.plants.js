// priority: 0
"use strict";

/**
 * @param {Internal.RecipesEventJS} event 
 */
function registerTFGPlantRecipes(event) {

	// I hate this but it stops issues with tag load ordering
	const blacklist = [
		"tfg:plant/barnacles",
        "tfg:plant/mussels",
        "tfg:plant/starfish",
        "tfc:plant/saguaro",
        "tfc:plant/saguaro_fruit",
		"firmalife:plant/basil",
		"firmalife:plant/bay_laurel",
		"firmalife:plant/cardamom",
		"firmalife:plant/cilantro",
		"firmalife:plant/cumin",
		"firmalife:plant/oregano",
		"firmalife:plant/pimento",
		"firmalife:plant/vanilla",
		"tfc:plant/blackberry_bush",
		"tfc:plant/raspberry_bush",
		"tfc:plant/blueberry_bush",
		"tfc:plant/elderberry_bush",
		"tfc:plant/snowberry_bush",
		"tfc:plant/bunchberry_bush",
		"tfc:plant/gooseberry_bush",
		"tfc:plant/cloudberry_bush",
		"tfc:plant/strawberry_bush",
		"tfc:plant/wintergreen_berry_bush",
		"tfc:plant/cranberry_bush",
		"tfc:plant/cherry_sapling",
		"tfc:plant/green_apple_sapling",
		"tfc:plant/lemon_sapling",
		"tfc:plant/olive_sapling",
		"tfc:plant/orange_sapling",
		"tfc:plant/peach_sapling",
		"tfc:plant/plum_sapling",
		"tfc:plant/red_apple_sapling",
		"tfc:plant/banana_sapling",
		"firmalife:plant/cocoa_sapling",
		"firmalife:plant/fig_sapling",
		"tfg:fruit_trees/lavacado_sapling",
		"tfg:fruit_trees/magmango_sapling",
		"firmalife:plant/pineapple_bush",
		"firmalife:plant/nightshade_bush"
	];
	
	const plants = Ingredient.of('#tfg:unposter_growable').itemIds.toArray().map(String);
	plants.forEach(plant => {
		if (plant.startsWith('beneath:food/')) {
			plant = plant.replace(/food/g, 'mushroom')
		}
		else if (plant == "tfg:food/fly_agaric") {
			plant = "tfg:fly_agaric";
		}
		else if (blacklist.includes(plant)) {
			return;
		}
		else {
			var item = Item.of(plant);
			if (item.hasTag('tfg:unposter_blacklist')
				|| item.hasTag('tfc:crops')
				|| item.hasTag("tfc:wild_crops")
				|| item.hasTag("tfc:berry_bushes")
				|| item.hasTag("tfc:wild_fruits")
				|| item.hasTag("tfg:is_anemone")) {
				return;
			}		
		}

		event.custom({
			type: 'tfg:unposter',
			plant: plant
		})
		.id(`tfg:unposter/${global.linuxUnfucker(plant)}`)
	})

}