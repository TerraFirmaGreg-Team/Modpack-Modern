"use strict";

//#region Food Data
/** @param {Internal.TFCDataEventJS} event */
function registerTFGFoodData(event) {

	// Load nutrient types.
	const $Nutrient = Java.loadClass('net.dries007.tfc.common.capabilities.food.Nutrient');

	/**
	 * Registers food items from the `TFG_CREATE_GENERIC_FOOD_ITEM` array. 
	 * Each item should have an id, and either nutrition or mealType defined.
	 */
	global.TFG_CREATE_GENERIC_FOOD_ITEM.forEach((foodItem) => {
		
		event.itemHeat(foodItem.id, 1, null, null);

		if (!foodItem.nutrition && !foodItem.mealType) return;
		
		event.foodItem(foodItem.id, (food) => {
			// Set meal type.
			if (foodItem.mealType) {
				food.type(foodItem.mealType);
				return;
			}
			// Set basic properties.
			// Hunger defaults to 4 if not specified, but if its 0 it wont set any value.
			if (foodItem.nutrition.hunger !== 0 && !foodItem.inedible) {
				food.hunger(foodItem.nutrition.hunger !== undefined && foodItem.nutrition.hunger !== null ? foodItem.nutrition.hunger : 4);
			};
			foodItem.nutrition.saturation && food.saturation(foodItem.nutrition.saturation);
			foodItem.nutrition.water && food.water(foodItem.nutrition.water);
			// Decay defaults to 0 (non-perishable).
			food.decayModifier(foodItem.nutrition.decay || 0);

			// Set nutrition dynamically using enum entries. Defaults to none.
			$Nutrient.VALUES.forEach(nutrient => {
				const nutrientName = nutrient.getSerializedName();
				if (foodItem.nutrition[nutrientName]) {
					food[nutrientName](foodItem.nutrition[nutrientName]);
				}
			});
		});
	});

	// Ice shavings
	event.foodItem('firmalife:ice_shavings', food => {
		food.water(5)
		food.cooling(0.1)
		food.decayModifier(0)
	});

	// Cave Pumpkin
	event.foodItem("betterend:cave_pumpkin", (food) => {
		food.hunger(4);
		food.saturation(0);
		food.decayModifier(0.5);
	});

	// Ice Soup
	event.foodItem("tfg:food/ice_soup", (food) => {
		food.hunger(0);
		food.saturation(0);
		food.water(20);
		food.cooling(3);
		food.decayModifier(0);
	});

	// Honeyed Apple
	event.foodItem('create:honeyed_apple', (food) => {
		food.hunger(4.0);
		food.decayModifier(0.8);
		food.water(5);
		food.fruit(1);
		food.sugary(1);
		food.saturation(1);
	});

	// Food Items registered in core.
	// Lavacado
	event.foodItem('tfg:food/lavacado', (food) => {
		food.hunger(4.0);
		food.decayModifier(2);
		food.vegetables(1.5);
		food.saturation(1);
	});

	// Magmango
	event.foodItem('tfg:food/magmango', (food) => {
		food.hunger(4.0);
		food.decayModifier(2.25);
		food.water(15);
		food.fruit(1.5);
		food.saturation(1);
	});

	// Date
	event.foodItem('tfg:food/date', (food) => {
		food.hunger(4.0);
		food.decayModifier(2.2);
		food.fruit(1);
		food.saturation(0.5);
	});

	// Acai
	event.foodItem('tfg:food/acai', (food) => {
		food.hunger(4.0);
		food.decayModifier(2.2);
		food.water(10);
		food.fruit(1.5);
		food.saturation(1);
	});

	// Oil Palm
	event.foodItem('tfg:food/oil_palm', (food) => {
		food.hunger(4.0);
		food.decayModifier(1.8);
		food.water(5);
	});

	// Coconuts
	event.foodItem('tfg:palm_tree/coconut_fruit_green', (food) => {
		food.decayModifier(1.6);
	});
	event.foodItem('tfg:palm_tree/coconut_fruit_brown', (food) => {
		food.decayModifier(2);
	});

	// Fly Agaric
	event.foodItem('tfg:food/fly_agaric', (food) => {
		food.hunger(4.0);
		food.decayModifier(2.1);
		food.water(2);
		food.vegetables(1.0);
		food.nauseating(2.0);
	});

	// Eggs
	/**
	 * Array of egg items to get food data. 
	 * Do not register eggs that can be fertilized here. Those items dynamically change expiration time.
	 * @type {{String<Item>}}
	 */
	const eggItems = [
		'wan_ancient_beasts:charger_egg',
		'wan_ancient_beasts:crusher_egg',
		'wan_ancient_beasts:eater_egg',
		'wan_ancient_beasts:glider_egg',
		'wan_ancient_beasts:petrified_egg',
		'wan_ancient_beasts:raider_egg',
		'wan_ancient_beasts:snatcher_egg',
		'wan_ancient_beasts:soarer_egg',
		'wan_ancient_beasts:surfer_egg',
		'wan_ancient_beasts:walker_egg',
		'species:cruncher_egg',
		'species:birt_egg',
		'species:petrified_egg',
		'species:springling_egg'
	];
	eggItems.forEach(egg => {
		event.itemHeat(egg, 1, null, null);
		event.foodItem(egg, food => {
			food.decayModifier(2)
		});
	});

	event.foodItem('species:cracked_wraptor_egg', food => {
		food.hunger(4)
		food.saturation(1)
		food.water(5)
		food.decayModifier(3)
	});
	
	// Biochem Items
	event.foodItem("tfg:progenitor_cells", (food) => {
		food.decayModifier(1);
	});
	event.foodItem("tfg:rough_endoplasmic_reticula", (food) => {
		food.decayModifier(0.5);
	});
	event.foodItem("tfg:smooth_endoplasmic_reticula", (food) => {
		food.decayModifier(0.5);
	});

	//#endregion
	//#region Drinkables

	global.ALCOHOLS.forEach(alcohol => {

		// Base Alcohols
		if (alcohol.genBase) {
			event.drinkable(alcohol.id, (data) => {
				data.thirst(50)
				data.intoxication(4000)
				data.mayDrinkWhenFull(true)
				if (alcohol.effects) {
					alcohol.effects.forEach(mobEffect => {
						data.effect(mobEffect.id, (effect) => {
							effect.amplifier(mobEffect.strength || 0);
							effect.duration(mobEffect.duration || 1600);
							effect.chance(mobEffect.chance || 1);
						});
					});
				}
			});
		}

		// Aged Alcohols
		if (alcohol.genAged) {
			event.drinkable(alcohol.agedId, (data) => {
				data.thirst(50)
				data.intoxication(4000)
				data.mayDrinkWhenFull(true)
				if (alcohol.agedEffects) {
					alcohol.agedEffects.forEach(mobEffect => {
						data.effect(mobEffect.id, (effect) => {
							effect.amplifier(mobEffect.strength || 0);
							effect.duration(mobEffect.duration || 1600);
							effect.chance(mobEffect.chance || 1);
						});
					});
				}
			});
		}

		// Distilled Alcohols
		if (alcohol.genDistilled) {
			event.drinkable(alcohol.distilledId, (data) => {
				data.thirst(30)
				data.intoxication(6000)
				data.mayDrinkWhenFull(true)
				if (alcohol.distilledEffects) {
					alcohol.distilledEffects.forEach(mobEffect => {
						data.effect(mobEffect.id, (effect) => {
							effect.amplifier(mobEffect.strength || 0);
							effect.duration(mobEffect.duration || 1600);
							effect.chance(mobEffect.chance || 1);
						});
					});
				}
				data.effect('minecraft:blindness', (effect) => {
					effect.amplifier(0);
					effect.duration(400);
					effect.chance(0.2);
				});
			});
		}

		// Vintage Alcohols
		if (alcohol.genVintage) {
			event.drinkable(alcohol.vintageId, (data) => {
				data.thirst(50)
				data.intoxication(4000)
				data.mayDrinkWhenFull(true)
				if (alcohol.vintageEffects) {
					alcohol.vintageEffects.forEach(mobEffect => {
						data.effect(mobEffect.id, (effect) => {
							effect.amplifier(mobEffect.strength || 0);
							effect.duration(mobEffect.duration || 1600);
							effect.chance(mobEffect.chance || 1);
						});
					});
				}
			});
		}
	});

	// Proto Growth Medium
	event.drinkable("tfg:proto_growth_medium", (data) => {
		data.thirst(10);
		data.food(food => {
			food.dairy(5);
			food.protein(1);
		});
		data.effect("minecraft:absorption", (effect) => {
			effect.amplifier(2);
			effect.chance(0.25);
			effect.duration(1200);
		});
	});

	// Muddy Water
	event.drinkable('tfg:muddy_water', (data) => {
		data.thirst(10);
		data.food(food => {
			food.parasites(0.25);
			food.nauseating(10);
		});
		data.effect("tfc:thirst", (effect) => {
			effect.chance(1);
			effect.duration(20*10);
		});
	});

	// Semiheavy Ammoniacal Water
	event.drinkable("tfg:semiheavy_ammoniacal_water", (data) => {
		data.thirst(10);
		data.effect("minecraft:nausea", (effect) => {
			effect.chance(0.5);
			effect.duration(200);
		});
	});

	// Rich Stock
	event.drinkable('tfg:rich_stock', (data) => {
		data.thirst(4);
		data.effect("tfc:thirst", (effect) => {
			effect.chance(0.2);
			effect.duration(20*5);
		});
	});

	// Light Stock
	event.drinkable('tfg:light_stock', (data) => {
		data.thirst(4);
		data.effect("tfc:thirst", (effect) => {
			effect.chance(0.2);
			effect.duration(20*5);
		});
	});

	// Seafood Stock
	event.drinkable('tfg:seafood_stock', (data) => {
		data.thirst(4);
		data.effect("tfc:thirst", (effect) => {
			effect.chance(0.2);
			effect.duration(20*5);
		});
	});

	// Ramen Broth
	event.drinkable('tfg:ramen_broth', (data) => {
		data.thirst(4);
		data.effect("tfc:thirst", (effect) => {
			effect.chance(0.3);
			effect.duration(20*5);
		});
	});

	// Pho Broth
	event.drinkable('tfg:pho_broth', (data) => {
		data.thirst(4);
		data.effect("tfc:thirst", (effect) => {
			effect.chance(0.3);
			effect.duration(20*5);
		});
	});

	// Brown Gravy
	event.drinkable('tfg:brown_gravy', (data) => {
		data.thirst(2);
		data.effect("tfc:thirst", (effect) => {
			effect.chance(0.3);
			effect.duration(20*5);
		});
	});

	//#endregion
};

//#region Food Size Data
/** @param {Internal.TFCDataEventJS} event */
function registerTFGFoodItemSize(event) {

	// Loop through generic food items and set size. Defaults to `small, light`.
	global.TFG_CREATE_GENERIC_FOOD_ITEM.forEach((foodItem) => {

		const volume = foodItem.size?.volume || 'small';
		const weight = foodItem.size?.weight || 'light';

		event.itemSize(foodItem.id, volume, weight, foodItem.id.split(':').pop());

	});
	
	// TFG Earth Crops
	event.itemSize("tfg:rapeseed_product", "small", "light", "rapeseed_product");
	event.itemSize("tfg:sunflower_product", "small", "light", "sunflower_product");
	
	// TFG Mars Crops
	event.itemSize("betterend:amber_root_product", "small", "light", "amber_roots");
	event.itemSize("betterend:blossom_berry_product", "small", "light", "amber_roots");
	event.itemSize("betterend:cave_pumpkin", "small", "light", "amber_roots");
	event.itemSize("betterend:chorus_mushroom_product", "small", "light", "amber_roots");
	event.itemSize("betterend:shadow_berry_product", "small", "light", "amber_roots");

	// Honeyed Apples
	event.itemSize("create:honeyed_apple", "small", "light")

	// Jam
	event.itemSize('#tfc:foods/sealed_preserves', 'tiny', 'medium', 'sealed_preserves')
	event.itemSize('#tfc:foods/preserves', 'tiny', 'medium', 'preserves')
};