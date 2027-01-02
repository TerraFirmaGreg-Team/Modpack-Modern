"use strict";

function registerTFGFoodItemTags(event) {

	// Crops
	event.add('tfc:compost_greens_high', 'tfg:rapeseed_product')
	event.add('tfc:compost_greens_high', 'tfg:sunflower_product')
	event.add('tfc:compost_greens_high', 'tfg:flax_product')
	event.add('tfc:compost_greens_high', 'tfg:cotton_product')
	event.add('tfc:compost_greens_high', 'tfg:lunar_chorus_flower')

	event.add("tfg:sugars", "minecraft:sugar");
	event.add("tfg:sugars", "afc:birch_sugar");
	event.add("tfg:sugars", "afc:maple_sugar");

	event.add('tfc:foods/vegetables', 'tfg:food/lavacado')
	event.add('tfc:foods/fruits', 'tfg:food/magmango')

	const RAW_MEATS = [
		'tfg:food/raw_birt',
		'tfg:food/raw_crawlermari',
		'tfg:food/raw_limpet'
	]
	RAW_MEATS.forEach(meat => {
		event.add('tfc:foods', meat)
		event.add('tfc:foods/meats', meat)
		event.add('tfc:foods/raw_meats', meat)
	})

	const COOKED_MEATS = [
		'tfg:food/cooked_birt',
		'tfg:food/cooked_crawlermari',
		'tfg:food/cooked_limpet'
	]
	COOKED_MEATS.forEach(meat => {
		event.add('tfc:foods', meat)
		event.add('tfc:foods/meats', meat)
		event.add('tfc:foods/cooked_meats', meat)
	})

	global.WARMING_FOODS.forEach(food => { event.add('tfg:warming_foods', food) })

	// Alias of tfc:foods/preserves, used to give the 2-jam sandwich recipe a distinct tree key in GT's RecipeDB.
	event.add('tfc:foods/preserves_2', '#tfc:foods/preserves')

    event.add('tfg:foods/all_jams', '#tfc:sealed_jars');
    event.add('tfg:foods/all_jams', '#tfc:foods/preserves');

	event.add('tfg:raw_dinosaur_meat', 'tfg:food/raw_sniffer_beef')
	event.add('tfg:raw_dinosaur_meat', 'tfg:food/raw_wraptor')
	event.add('tfg:raw_dinosaur_meat', 'tfg:food/raw_springling_collar')
	event.add('tfg:raw_dinosaur_meat', 'tfg:food/raw_walker_steak')
	event.add('tfg:raw_dinosaur_meat', 'tfg:food/raw_glider_wings')
	event.add('tfg:raw_dinosaur_meat', 'tfg:food/raw_whole_soarer')
	event.add('tfg:raw_dinosaur_meat', 'tfg:food/raw_crusher_meat')
	event.add('tfg:raw_dinosaur_meat', 'tfg:food/raw_goober_meat')
	event.add('tfg:raw_dinosaur_meat', 'tfg:food/raw_cruncher_ribs')
	event.add('tfg:raw_dinosaur_meat', 'tfg:food/raw_surfer_steak')
	event.add('tfg:raw_dinosaur_meat', 'wan_ancient_beasts:raw_ancient_meat')
	// TODO add meat for charger, raider, snatcher

	/**
	 * List of items that can make light stock.
	 * @type {string[]}
	 */
	const makesLightStock = [
		'tfc:food/chicken',
		'tfc:food/cooked_chicken',
		'tfc:food/quail',
		'tfc:food/cooked_quail',
		'tfc:food/pheasant',
		'tfc:food/cooked_pheasant',
		'tfc:food/grouse',
		'tfc:food/cooked_grouse',
		'tfc:food/turkey',
		'tfc:food/cooked_turkey',
		'tfc:food/peafowl',
		'tfc:food/cooked_peafowl',
		'tfc:food/rabbit',
		'tfc:food/cooked_rabbit',
		'tfc:food/duck',
		'tfc:food/cooked_duck',
		'tfg:food/raw_birt',
		'tfg:food/cooked_birt',
		'tfg:food/raw_moon_rabbit',
		'tfg:food/cooked_moon_rabbit',
		'tfg:food/raw_wraptor',
		'tfg:food/cooked_wraptor',
		'tfg:food/raw_glider_wings',
		'tfg:food/cooked_glider_wings',
		'tfg:food/raw_whole_soarer',
		'tfg:food/cooked_whole_soarer'
	];
	makesLightStock.forEach(item => {
		event.add('tfg:foods/makes_light_stock', item);
	});

	/**
	 * List of items that can make seafood stock.
	 * @type {string[]}
	 */
	const makesSeafoodStock = [
		'#minecraft:fishes',
	];
	makesSeafoodStock.forEach(item => {
		event.add('tfg:foods/makes_seafood_stock', item);
	});

	/**
	 * List of items that can make rich stock.
	 * @type {string[]}
	 */
	const makesRichStock = [
		'tfc:food/beef',
		'tfc:food/cooked_beef',
		'tfc:food/mutton',
		'tfc:food/cooked_mutton',
		'tfc:food/bear',
		'tfc:food/cooked_bear',
		'tfc:food/horse_meat',
		'tfc:food/cooked_horse_meat',
		'tfc:food/venison',
		'tfc:food/cooked_venison',
		'tfc:food/chevon',
		'tfc:food/cooked_chevon',
		'tfc:food/gran_feline',
		'tfc:food/cooked_gran_feline',
		'tfc:food/turtle',
		'tfc:food/cooked_turtle',
		'tfc:food/camelidae',
		'tfc:food/cooked_camelidae',
		'tfg:food/raw_glacian_mutton',
		'tfg:food/cooked_glacian_mutton',
		'tfg:food/raw_sniffer_beef',
		'tfg:food/cooked_sniffer_beef',
		'tfg:food/raw_walker_steak',
		'tfg:food/cooked_walker_steak',
		'tfg:food/raw_crusher_meat',
		'tfg:food/cooked_crusher_meat',
		'tfg:food/raw_bison_meat',
		'tfg:food/cooked_bison_meat',
		'wan_ancient_beasts:raw_ancient_meat',
		'wan_ancient_beasts:cooked_ancient_meat'
	];
	makesRichStock.forEach(item => {
		event.add('tfg:foods/makes_rich_stock', item);
	});

	/**
	 * @type {string[]} - List of cheese curd item IDs.
	 */
	const cheeseCurds = [
		'firmalife:food/yak_curd',
		'firmalife:food/goat_curd',
		'firmalife:food/milk_curd',
		'tfc_gourmet:ox_curd',
		'tfc_gourmet:sheep_curd',
		'tfc_gourmet:alpaca_curd'
	];
	cheeseCurds.forEach(item => {
		event.add('tfg:foods/cheese_curds', item);
	});

	/**
	 * @type {string[]} - List of item tags and item IDs that can be used on burgers.
	 */
	const usable_in_burgers = [
		'#tfc:foods/vegetables',
		'firmalife:food/cooked_bacon',
		'tfc:food/cooked_egg',
		'firmalife:food/tofu'
	];
	usable_in_burgers.forEach(item => {
		event.add('tfg:foods/usable_in_burgers', item);
	});

	/**
	 * @type {string[]} - List of cheese tags and item IDs that can be used on a cheeseburger.
	 */
	const cheeses = [
		'#firmalife:foods/cheeses',
		'tfg:food/slice_of_cheese',
		'firmalife:food/shredded_cheese',
		'#tfc_gourmet:foods/brinza'
	];
	cheeses.forEach(item => {
		event.add('tfg:foods/cheeses', item);
	});
	
	/**
	 * List of raw noodles.
	 * @type {string[]}
	 */
	const rawNoodles = [
		'firmalife:food/raw_egg_noodles',
		'firmalife:food/raw_rice_noodles',
		'tfg:food/raw_alkali_noodles',
	];
	rawNoodles.forEach(item => {
		event.add('tfg:foods/raw_noodles', item);
	});

	/**
	 * @type {string[]} - List of item IDs that can be used as burger meats.
	 */
	const burgerMeats = [
		'tfc:food/beef',
		'tfc:food/turkey',
		'tfc:food/venison',
		'tfg:food/raw_sniffer_beef',
		'tfg:food/raw_crusher_meat',
		'tfg:food/raw_bison_meat',
		'wan_ancient_beasts:raw_ancient_meat'
	];
	burgerMeats.forEach(item => {
		event.add('tfg:foods/burger_meats', item);
	});

	// Spice tags
	global.SPICES.forEach(spice => {
		event.add('tfg:foods/spices', spice.product);
		event.add('tfg:foods/spice_plants', spice.plant);
	});

	/**
	 * @type {string[]} - List of item IDs that can be used as general spice herbs.
	 */
	const herbs = [
		'tfg:spice/bay_leaf',
		'tfg:spice/cilantro_leaves',
		'tfg:spice/oregano_leaves',
		'firmalife:spice/basil_leaves'
	];
	herbs.forEach(item => {
		event.add('tfg:foods/spices/herbs', item);
	});

	/**
	 * @type {string[]} - List of item tags and item IDs that are allowed to be used in oatmeal.
	 */
	const usable_in_oatmeal = [
		'#tfc:foods/fruits',
		'tfc:food/oat_grain',
		'#firmalife:foods/chocolate'
	];
	usable_in_oatmeal.forEach(item => {
		event.add('tfg:foods/usable_in_oatmeal', item);
	});

	/**
	 * @type {string[]} - List of citrus fruit item IDs.
	 */
	const citrus_fruits = [
		'tfc:food/orange',
		'tfc:food/lemon',
		'minecraft:glow_berries'
	];
	citrus_fruits.forEach(item => {
		event.add('tfg:foods/citrus_fruits', item);
	});

	/**
	 * List of item tags and item IDs that are allowed to be used in a meal bag.
	 * @type {string[]}
	 */
	const usable_in_meal_bag = [
		'#tfc:foods/meats',
		'#minecraft:fishes',
		'#tfc:foods/grains',
		'#tfc:foods/vegetables',
		'#tfc:foods/fruits',
		'#tfc:foods/dairy',
		'#tfc:foods/preserves',
		'#firmalife:foods/chocolate',
		'#tfcchannelcasting:foods/chocolate_sweet',
		'firmalife:food/sugar_cookie',
		'firmalife:food/chocolate_chip_cookie',
		'firmalife:food/vanilla_ice_cream',
		'firmalife:food/strawberry_ice_cream',
		'firmalife:food/chocolate_ice_cream',
		'tfc:food/cooked_egg',
		'tfc:food/boiled_egg',
		'firmalife:food/pickled_egg',
		'tfc:food/cooked_rice',
		'firmalife:food/cooked_pasta',
		'firmalife:food/pasta_with_tomato_sauce',
		'firmalife:food/cooked_rice_noodles',
		'firmalife:food/tortilla_chips',
		'firmalife:food/shredded_cheese',
		'firmalife:food/salsa',
		'firmalife:food/tomato_sauce',
		'tfg:roasted_sunflower_seeds',
		'tfg:food/cooked_dino_nugget',
		'firmalife:food/toast',
		'firmalife:food/toast_with_butter',
		'firmalife:food/toast_with_jam',
		'firmalife:food/butter',
		'tfc_gourmet:adjika',
		'tfc_gourmet:tzatziki',
		'tfc_gourmet:falafel',
		'tfc_gourmet:hummus',
		'tfc_gourmet:sauerkraut',
		'tfc_gourmet:bratwurst',
		'tfg:buttered_popcorn'
	];
	usable_in_meal_bag.forEach(item => {
		event.add('tfg:foods/usable_in_meal_bag', item);
	});

	/** @type {{String[]}} List of items that can go in a savory pie */
	const usable_in_savory_pie = [
		'#tfc:foods/meats',
		'#tfc:foods/vegetables',
		'#tfg:foods/cheeses'
	];
	usable_in_savory_pie.forEach(item => {
		event.add('tfg:foods/usable_in_savory_pie', item);
	});

	/** @type {{String[]}} List of items that can go in moqueca */
	const usable_in_moqueca = [
		'#minecraft:fishes',
		'#tfc:foods/vegetables',
		'tfc:food/boiled_egg',
		'firmalife:food/pickled_egg',
		'tfc:food/banana',
	];
	usable_in_moqueca.forEach(item => {
		event.add('tfg:foods/usable_in_moqueca', item);
	});

	/** @type {{String[]}} List of items that can go in pho */
	const usable_in_pho = [
		'#tfc:foods/meats',
		'#tfc:foods/vegetables',
		'tfc:food/boiled_egg',
		'tfc:food/cooked_egg',
		'firmalife:food/pickled_egg',
		'tfc:food/lemon',
		'firmalife:food/pineapple',
		'tfg:food/date',
	];
	usable_in_pho.forEach(item => {
		event.add('tfg:foods/usable_in_pho', item);
	});

	/** @type {{String[]}} List of items that can go in ramen */
	const usable_in_ramen = [
		'#tfc:foods/meats',
		'#tfc:foods/vegetables',
		'tfc:food/boiled_egg',
		'tfc:food/cooked_egg',
		'firmalife:food/pickled_egg',
		'tfc:food/cattail_root',
		'tfc:food/taro_root',
		'tfg:roasted_sunflower_seeds',
		'betterend:amber_root_product',
		'tfc:food/plum',
	];
	usable_in_ramen.forEach(item => {
		event.add('tfg:foods/usable_in_ramen', item);
	});

	/** @type {{String[]}} List of items that can go in curry */
	const usable_in_curry = [
		'#tfc:foods/meats',
		'#tfc:foods/vegetables',
		'#tfc:foods/apples',
		'firmalife:food/dark_chocolate',
	];
	usable_in_curry.forEach(item => {
		event.add('tfg:foods/usable_in_curry', item);
	});

	/** @type {{String[]}} List of items that can go in miso soup */
	const usable_in_miso_soup = [
		'#forge:mushrooms',
		'firmalife:food/tofu',
		'tfc:food/dried_kelp',
		'tfc:food/dried_seaweed',
		'tfc:food/onion',
	];
	usable_in_miso_soup.forEach(item => {
		event.add('tfg:foods/usable_in_miso_soup', item);
	});

	/** @type {{String[]}} List of items that can go in egg noodle soup */
	const usable_in_egg_noodle_soup = [
		'#tfg:foods/makes_light_stock',
		'#tfc:foods/vegetables'
	];
	usable_in_egg_noodle_soup.forEach(item => {
		event.add('tfg:foods/usable_in_egg_noodle_soup', item);
	});

	event.add('tfg:foil_packs', 'tfg:foil_pack');
	event.add('tfg:foil_packs', 'tfg:clean_foil_pack')

	event.add('tfg:solid_fats', 'firmalife:food/butter')
	event.add('tfg:solid_fats', 'tfc:blubber')

	// Space foods
	event.add('tfc:foods', 'minecraft:glow_berries')
	event.add('tfc:foods', 'minecraft:chorus_fruit')
	event.add('tfc:foods', 'minecraft:popped_chorus_fruit')

	event.add('tfc:foods/vegetables', 'tfg:food/fly_agaric')
	event.add('tfc:foods/fruits', 'minecraft:glow_berries')
	event.add('tfc:foods/fruits', 'minecraft:chorus_fruit')
	event.add('tfc:foods/fruits', 'minecraft:popped_chorus_fruit')

	event.add('beneath:usable_in_juicer', 'minecraft:glow_berries')
	event.add('beneath:usable_in_juicer', 'minecraft:chorus_fruit')
	event.add('beneath:usable_in_juicer', 'tfg:food/fly_agaric')
	event.add('beneath:usable_in_juicer', 'tfc:plant/saguaro_fruit')
	event.add('beneath:usable_in_juicer', 'tfc:plant/barrel_cactus')
	event.add('beneath:usable_in_juicer', 'tfc:plant/silken_pincushion_cactus')
	event.add('beneath:usable_in_juicer', 'tfc:plant/saguaro_fruit')
	event.add('beneath:usable_in_juicer', 'tfg:plant/prickly_pear')
	event.add('beneath:usable_in_juicer', 'tfg:plant/prickly_pear_purple')

	event.add('tfc:foods/usable_in_soup', 'tfg:food/fly_agaric')
	event.add('tfc:foods/usable_in_soup', 'minecraft:glow_berries')
	event.add('tfc:foods/usable_in_soup', 'minecraft:chorus_fruit')
	event.add('tfc:foods/usable_in_soup', 'minecraft:popped_chorus_fruit')
	event.add('tfc:foods/usable_in_soup', '#tfg:martian_herbivore_foods')
	
	// Make eggs not useless
    event.add('tfc:foods/usable_in_salad', 'firmalife:food/pickled_egg')
    event.add("tfc:foods/usable_in_salad", "tfc:food/cooked_egg");
    event.add("tfc:foods/usable_in_salad", "tfc:food/boiled_egg");
    event.add("tfc:foods/usable_in_jam_sandwich", "tfc:food/cooked_egg");
    event.add("tfc:foods/usable_in_jam_sandwich", "tfc:food/boiled_egg");
    event.add("tfc:foods/usable_in_sandwich", "tfc:food/cooked_egg");
    event.add("tfc:foods/usable_in_sandwich", "tfc:food/boiled_egg");
    event.add("tfc:foods/usable_in_sandwich", "firmalife:food/pickled_egg");
	
	event.add('tfc:foods/usable_in_salad', 'tfg:food/fly_agaric')
	event.add('tfc:foods/usable_in_salad', 'minecraft:glow_berries')
	event.add('tfc:foods/usable_in_salad', 'minecraft:chorus_fruit')
	event.add('tfc:foods/usable_in_salad', 'minecraft:popped_chorus_fruit')

	event.add('tfc:rabbit_food', 'minecraft:chorus_fruit')
	event.add('tfc:rabbit_food', 'minecraft:popped_chorus_fruit')

	event.add('tfg:camel_food', '#tfc:foods/grains')
	event.add('tfg:camel_food', '#tfc:foods/fruits')

	event.add('tfc:foods', 'ad_astra:cheese')
	event.add('tfc:foods/dairy', 'ad_astra:cheese')
	event.add('tfc:foods/usable_in_sandwich', 'ad_astra:cheese')
	event.add('tfc:foods/usable_in_jam_sandwich', 'ad_astra:cheese')
	event.add('firmalife:foods/cheeses', 'ad_astra:cheese')

	// Auto-eat blacklist for backpack feeding upgrade and quarktech helmet
	const AUTO_EAT_BLACKLIST = [
		'#tfg:medicine',
		'minecraft:rotten_flesh',
		'#beneath:poisonous_mushrooms'
	]
	AUTO_EAT_BLACKLIST.forEach(food => {
		event.add('tfg:auto_eat_blacklist', food)
	})

	/**
	 * List of items that the player can drink from.
	 * @type {Item[]}
	 */
	const drinkingVessels = [
		'#tfc:glass_bottles',
		'tfc:ceramic/jug',
		'#waterflasks:flasks',
		'firmalife:wine_glass'
	];
	drinkingVessels.forEach(item => {
		event.add('tfg:drinking_vessels', item)
	});

	/**
	 * List of items that can go in appliance catalyst slots.
	 * @type {Item[]}
	 */
	const applianceCatalysts = [
		'#tfc:glass_bottles',
		'#firmalife:wine_bottles',
		'tfc:empty_jar',
		'tfc:empty_jar_with_lid',
		'firmalife:empty_jar_with_stainless_steel_lid',
		'#tfc:bowls',
		'#firmalife:pie_pans',
		'tfg:foil_pack',
		'#gtceu:molds',
		'#tfc:molds'
	];
	applianceCatalysts.forEach(item => {
		event.add('tfg:appliance_catalysts', item)
	});

	/**
	 * List of items that can go in appliance tool slots.
	 * @type {Item[]}
	 */
	const applianceTools = [
		'firmalife:spoon',
		'tfc:jacks',
		'tfc:paddle',
		'#forge:tools/knives',
		'#forge:tools/butchery_knives',
		'#tfc:maces',
		'#forge:whisks',
		'#forge:rods/wooden',
		'#tfchotornot:tongs'
	];
	applianceTools.forEach(item => {
		event.add('tfg:appliance_tools', item)
	});

	/**
	 * List of items that can't go into a firebox top oven.
	 * @type {Item[]}
	 */
	const fireBoxTopOvenBlacklist = [
		'#firmalife:usable_on_oven',
		'#forge:tools/igniter'
	];
	fireBoxTopOvenBlacklist.forEach(item => {
		event.add('tfg:oven_blacklisted', item)
	});
}

function registerTFGFoodBlockTags(event) {
	//crop stuff
	event.add('tfc:crops', 'tfg:rapeseed')
	event.add('tfc:mineable_with_sharp_tool', 'tfg:rapeseed')

	event.add('tfc:crops', 'tfg:sunflower')
	event.add('tfc:mineable_with_sharp_tool', 'tfg:sunflower')
	
	event.add('tfc:crops', 'tfg:flax')
	event.add('tfc:mineable_with_sharp_tool', 'tfg:flax')
	
	event.add('tfc:crops', 'tfg:cotton')
	event.add('tfc:mineable_with_sharp_tool', 'tfg:cotton')

	event.add('ad_astra:destroyed_in_space', '#tfc:wild_fruits')
	event.add('ad_astra:destroyed_in_space', '#minecraft:saplings')
}
