"use strict";

function registerTFGOverworldItemTags(event) {
	event.add('c:hidden_from_recipe_viewers', 'tfg:plant/flame_vine_plant')
	event.add('c:hidden_from_recipe_viewers', 'tfg:plant/cycad_plant')
	event.add('c:hidden_from_recipe_viewers', 'tfg:plant/pale_hanging_moss_plant')
	event.add('c:hidden_from_recipe_viewers', 'tfg:volcanic_ash')
	event.add('c:hidden_from_recipe_viewers', 'tfg:pile/volcanic_ash')
	event.add('c:hidden_from_recipe_viewers', 'tfg:oil_slick')
	event.add('c:hidden_from_recipe_viewers', 'tfg:heavy_oil_slick')
	event.add('c:hidden_from_recipe_viewers', 'tfg:light_oil_slick')
	event.add('c:hidden_from_recipe_viewers', 'tfg:raw_oil_slick')
	event.add('c:hidden_from_recipe_viewers', 'tfg:big_volcano_smoke_emitter')
	event.add('c:hidden_from_recipe_viewers', 'tfg:natural_gas_emitter')
	event.add('c:hidden_from_recipe_viewers', 'tfg:natural_gas_bubble_emitter')

	global.NEW_OVERWORLD_PLANTS.forEach(plant => {
		event.add('tfc:plants', plant);
		event.add('tfc:compost_greens_low', plant);
	});

	event.add('tfc:fluxstone', 'tfg:plant/mussels');
	event.add('tfc:fluxstone', 'tfg:plant/barnacles');

	event.add('tfg:stone_composition/igneous_mafic', 'tfg:mafic_hornfels')
	event.add('tfg:stone_composition/metamorphic', 'tfg:pelitic_hornfels')
	event.add('tfg:stone_composition/sedimentary_carbonate', 'tfg:carbonate_hornfels')

	event.add('tfg:anemones', "tfg:plant/anemone_green");
	event.add('tfg:anemones', "tfg:plant/anemone_purple");
	event.add('tfg:anemones', "tfg:plant/anemone_large_orange");
	event.add('tfg:anemones', "tfg:plant/anemone_large_purple");
	event.add('tfc:compost_browns', '#tfg:anemones');

	event.add('tfc:makes_red_dye', 'tfg:plant/kinnikinnick')
	event.add('tfc:makes_red_dye', 'tfg:plant/tank_bromeliad')
	event.add('tfc:makes_brown_dye', 'tfg:plant/shawiash')
	event.add('tfc:makes_pink_dye', 'tfg:plant/ramunda')
	event.add('tfc:makes_pink_dye', 'tfg:plant/moss_campion')
	event.add('tfc:makes_magenta_dye', 'tfg:plant/azalea')
	event.add('tfc:makes_yellow_dye', 'tfg:plant/buttercup')
	event.add('tfc:makes_yellow_dye', 'tfg:plant/yellow_saxifrage')
	event.add('tfc:makes_yellow_dye', 'tfg:plant/cycad')
	event.add('tfc:makes_orange_dye', 'tfg:plant/elegant_sunburst_lichen')
	event.add('tfc:makes_orange_dye', 'tfg:plant/palash')
	event.add('tfc:makes_orange_dye', 'tfg:plant/qantu')
	event.add('tfc:makes_orange_dye', 'tfg:plant/flame_vine')
	event.add('tfc:makes_green_dye', 'tfg:plant/prickly_pear')
	event.add('tfc:makes_green_dye', 'tfg:plant/prickly_pear_purple')
	event.add('tfc:makes_green_dye', 'tfg:plant/silken_pincushion_cactus')
	event.add('tfc:makes_blue_dye', 'tfg:plant/cornflower')
	event.add('tfc:makes_light_blue_dye', 'tfg:plant/mountain_hullwort')
	event.add('tfc:makes_light_blue_dye', 'tfg:plant/penwortel')
	event.add('tfc:makes_purple_dye', 'tfg:plant/ramirezella')
	event.add('tfc:makes_white_dye', 'tfg:plant/edelweiss')
	event.add('tfc:makes_white_dye', 'tfg:plant/bear_grass')
	event.add('tfc:makes_light_gray_dye', 'tfg:plant/silver_bromeliad')
	event.add('tfc:makes_light_gray_dye', 'tfg:plant/eyeblossom')
	event.add('tfc:makes_gray_dye', 'tfg:plant/pale_hanging_moss')

	event.add('minecraft:flowers', 'tfg:plant/azalea')
	event.add('minecraft:flowers', 'tfg:plant/buttercup')
	event.add('minecraft:flowers', 'tfg:plant/cornflower')
	event.add('minecraft:flowers', 'tfg:plant/edelweiss')
	event.add('minecraft:flowers', 'tfg:plant/eyeblossom')
	event.add('minecraft:flowers', 'tfg:plant/mountain_hullwort')
	event.add('minecraft:flowers', 'tfg:plant/palash')
	event.add('minecraft:flowers', 'tfg:plant/penwortel')
	event.add('minecraft:flowers', 'tfg:plant/qantu')
	event.add('minecraft:flowers', 'tfg:plant/ramirezella')
	event.add('minecraft:flowers', 'tfg:plant/ramunda')
	event.add('minecraft:flowers', 'tfg:plant/yellow_saxifrage')

	event.add('tfg:unposter_growable', [
		"#tfc:plants",
        "#tfg:plants/beneath",
        "#tfg:moon_plants",
        "#tfg:mars_plants"
	]);
}

function registerTFGOverworldBlockTags(event) {
	event.add('tfg:dry_plant_plantable_on', '#minecraft:sand');
	event.add('tfg:dry_plant_plantable_on', '#forge:gravel');
	event.add('tfg:dry_plant_plantable_on', '#tfc:bush_plantable_on');
	event.add('tfg:dry_plant_plantable_on', '#forge:sandstone');

	event.add('tfg:epiphyte_plantable_on', '#minecraft:logs');
	event.add('tfg:epiphyte_plantable_on', '#forge:stone');
	event.add('tfg:epiphyte_plantable_on', '#forge:sandstone');
	event.add('tfg:epiphyte_plantable_on', '#forge:gravel');

	event.add('tfg:sea_stack_rocks', 'tfc:rock/hardened/basalt');
	event.add('tfg:sea_stack_rocks', 'tfc:rock/hardened/limestone');
	event.add('tfg:sea_stack_rocks', 'tfc:rock/hardened/marble');
	event.add('tfg:sea_stack_rocks', 'tfc:rock/hardened/rhyolite');

	event.add('tfg:anemone_plantable_on', '#forge:stone');
	event.add('tfg:anemone_plantable_on', '#forge:cobblestone');
	event.add('tfg:anemone_plantable_on', '#forge:gravel');
	event.add('tfg:anemone_plantable_on', '#minecraft:sand');
	event.add('tfg:anemone_plantable_on', '#forge:sandstone');

	event.add('tfg:is_anemone', 'tfg:plant/anemone_green');
	event.add('tfg:is_anemone', 'tfg:plant/anemone_purple');
	event.add('tfg:is_anemone', 'tfg:plant/anemone_large_orange');
	event.add('tfg:is_anemone', 'tfg:plant/anemone_large_purple');

	event.add('tfc:can_be_snow_piled', 'firmalife:plant/basil');
	event.add('tfc:can_be_snow_piled', 'firmalife:plant/bay_laurel');
	event.add('tfc:can_be_snow_piled', 'firmalife:plant/cardamom');
	event.add('tfc:can_be_snow_piled', 'firmalife:plant/cilantro');
	event.add('tfc:can_be_snow_piled', 'firmalife:plant/cumin');
	event.add('tfc:can_be_snow_piled', 'firmalife:plant/oregano');
	event.add('tfc:can_be_snow_piled', 'firmalife:plant/pimento');
	event.add('tfc:can_be_snow_piled', 'firmalife:plant/vanilla');
	event.add('tfc:can_be_snow_piled', 'beneath:sulfur');

	event.removeAll('firmalife:butterfly_grass_mutants');
	event.add('firmalife:butterfly_grass_mutants', 'tfc:plant/bluegrass')
	event.add('firmalife:butterfly_grass_mutants', 'tfc:plant/bromegrass')
	event.add('firmalife:butterfly_grass_mutants', 'tfc:plant/fountain_grass')
	event.add('firmalife:butterfly_grass_mutants', 'tfc:plant/orchard_grass')
	event.add('firmalife:butterfly_grass_mutants', 'tfc:plant/pampas_grass')
	event.add('firmalife:butterfly_grass_mutants', 'tfc:plant/raddia_grass')
	event.add('firmalife:butterfly_grass_mutants', 'tfc:plant/ryegrass')
	event.add('firmalife:butterfly_grass_mutants', 'tfc:plant/scutch_grass')
	event.add('firmalife:butterfly_grass_mutants', 'tfc:plant/switchgrass')
	event.add('firmalife:butterfly_grass_mutants', 'tfc:plant/tall_fescue_grass')
	event.add('firmalife:butterfly_grass_mutants', 'tfc:plant/timothy_grass')
	event.add('firmalife:butterfly_grass_mutants', 'tfg:plant/red_oat_grass')

	event.add('tfg:unposter_growable', [
		"#tfc:plants",
        "#tfg:plants/beneath",
        "#tfg:moon_plants",
        "#tfg:mars_plants"
	]);
	event.add('tfg:unposter_blacklist', [
		"#tfc:crops",
		"#tfc:wild_crops",
		"#tfc:berry_bushes",
		"#tfc:wild_fruits",
		"#tfg:is_anemone",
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
	]);

	event.add('tfc:kaolin_clay_replaceable', '#tfc:mud');

	event.add('tfc:powder_snow_replaceable', 'minecraft:snow_block');
	event.add('tfc:powder_snow_replaceable', 'minecraft:ice');
	event.add('tfc:powder_snow_replaceable', 'minecraft:packed_ice');
	event.add('tfc:powder_snow_replaceable', 'minecraft:blue_ice');

	event.add('tfc:can_carve', 'tfg:gilsonite');

    event.add("tfc:monster_spawns_on", "beneath:crackrack");
	event.add("tfc:monster_spawns_on", "minecraft:calcite");
	event.add("tfc:monster_spawns_on", "tfg:mafic_hornfels");
	event.add("tfc:monster_spawns_on", "tfg:carbonate_hornfels");
	event.add("tfc:monster_spawns_on", "tfg:pelitic_hornfels");
	event.add("tfc:monster_spawns_on", "minecraft:packed_ice");
	event.add("tfc:monster_spawns_on", "minecraft:blue_ice");
    event.add("tfc:monster_spawns_on", "#forge:sand");

	event.add('tfg:camel_faster_on', 'tfg:coarse_dirt/silty_loam')
	event.add('tfg:camel_faster_on', 'tfg:coarse_dirt/sandy_loam')
	event.add('tfg:camel_faster_on', 'tfg:coarse_dirt/silt')
	event.add('tfg:camel_faster_on', 'tfg:coarse_dirt/loam')
	event.add('tfg:camel_faster_on', 'tfg:coarse_dirt/alfisol')
	event.add('tfg:camel_faster_on', 'tfg:coarse_dirt/mollisol')
	event.add('tfg:camel_faster_on', 'tfg:coarse_dirt/oxisol')
	event.add('tfg:camel_faster_on', 'tfg:coarse_dirt/podzol')
	event.add('tfg:camel_faster_on', '#forge:gravel')
	event.add('tfg:camel_faster_on', '#forge:sand')
	event.add('tfg:camel_faster_on', 'tfc:raw_sandstone/brown')
	event.add('tfg:camel_faster_on', 'tfc:raw_sandstone/white')
	event.add('tfg:camel_faster_on', 'tfc:raw_sandstone/black')
	event.add('tfg:camel_faster_on', 'tfc:raw_sandstone/red')
	event.add('tfg:camel_faster_on', 'tfc:raw_sandstone/yellow')
	event.add('tfg:camel_faster_on', 'tfc:raw_sandstone/green')
	event.add('tfg:camel_faster_on', 'tfc:raw_sandstone/pink')
}

function registerTFGOverworldBiomeTags(event) {

	// Structures
	event.add('tfg:has_structure/plains_temperate_0', 'tfc:plains')
	event.add('tfg:has_structure/plains_temperate_0', 'tfc:plateau')
	event.add('tfg:has_structure/plains_temperate_0', 'tfc:highlands')

	event.add('tfg:has_structure/plains_temperate_0', 'tfg:earth/burren_plains')
	event.add('tfg:has_structure/plains_temperate_0', 'tfg:earth/burren_plateau')
	event.add('tfg:has_structure/plains_temperate_0', 'tfg:earth/drumlins')
	event.add('tfg:has_structure/plains_temperate_0', 'tfg:earth/extinct_shield_volcano')
	event.add('tfg:has_structure/plains_temperate_0', 'tfg:earth/grassy_dunes')
	event.add('tfg:has_structure/plains_temperate_0', 'tfg:earth/highlands')
	event.add('tfg:has_structure/plains_temperate_0', 'tfg:earth/inverted_patterned_ground')
	event.add('tfg:has_structure/plains_temperate_0', 'tfg:earth/knob_and_kettle')
	event.add('tfg:has_structure/plains_temperate_0', 'tfg:earth/patterned_ground')
	event.add('tfg:has_structure/plains_temperate_0', 'tfg:earth/plains')
	event.add('tfg:has_structure/plains_temperate_0', 'tfg:earth/plateau')
	event.add('tfg:has_structure/plains_temperate_0', 'tfg:earth/plateau_wide')
	event.add('tfg:has_structure/plains_temperate_0', 'tfg:earth/rocky_plateau')

	event.add('tfg:has_structure/aqueduct', 'tfc:plains')
	event.add('tfg:has_structure/aqueduct', 'tfc:highlands')
	event.add('tfg:has_structure/aqueduct', 'tfc:lowlands')
	event.add('tfg:has_structure/aqueduct', 'tfc:badlands')

	event.add('tfg:has_structure/aqueduct', 'tfg:earth/badlands')
	event.add('tfg:has_structure/aqueduct', 'tfg:earth/burren_badlands')
	event.add('tfg:has_structure/aqueduct', 'tfg:earth/burren_plains')
	event.add('tfg:has_structure/aqueduct', 'tfg:earth/burren_roche_moutonee')
	event.add('tfg:has_structure/aqueduct', 'tfg:earth/buttes')
	event.add('tfg:has_structure/aqueduct', 'tfg:earth/canyons')
	event.add('tfg:has_structure/aqueduct', 'tfg:earth/cenote_canyons')
	event.add('tfg:has_structure/aqueduct', 'tfg:earth/cenote_highlands')
	event.add('tfg:has_structure/aqueduct', 'tfg:earth/cenote_hills')
	event.add('tfg:has_structure/aqueduct', 'tfg:earth/cenote_plains')
	event.add('tfg:has_structure/aqueduct', 'tfg:earth/doline_canyons')
	event.add('tfg:has_structure/aqueduct', 'tfg:earth/doline_highlands')
	event.add('tfg:has_structure/aqueduct', 'tfg:earth/doline_plains')
	event.add('tfg:has_structure/aqueduct', 'tfg:earth/drumlins')
	event.add('tfg:has_structure/aqueduct', 'tfg:earth/extreme_doline_plateau')
	event.add('tfg:has_structure/aqueduct', 'tfg:earth/grassy_dunes')
	event.add('tfg:has_structure/aqueduct', 'tfg:earth/highlands')
	event.add('tfg:has_structure/aqueduct', 'tfg:earth/hoodoos')
	event.add('tfg:has_structure/aqueduct', 'tfg:earth/lowlands')
	event.add('tfg:has_structure/aqueduct', 'tfg:earth/mesas')
	event.add('tfg:has_structure/aqueduct', 'tfg:earth/plains')
	event.add('tfg:has_structure/aqueduct', 'tfg:earth/shilin_plains')
	event.add('tfg:has_structure/aqueduct', 'tfg:earth/shilin_hills')
	event.add('tfg:has_structure/aqueduct', 'tfg:earth/shilin_highlands')
	event.add('tfg:has_structure/aqueduct', 'tfg:earth/stair_step_canyons')
	event.add('tfg:has_structure/aqueduct', 'tfg:earth/tower_karst_canyons')
	event.add('tfg:has_structure/aqueduct', 'tfg:earth/tower_karst_highlands')
	event.add('tfg:has_structure/aqueduct', 'tfg:earth/tower_karst_plains')
	event.add('tfg:has_structure/aqueduct', 'tfg:earth/tuyas')

	event.add('tfg:has_structure/ocean_moai_0', 'tfc:volcanic_oceanic_mountains')
	event.add('tfg:has_structure/ocean_moai_0', 'tfc:volcanic_mountains')

	event.add('tfg:has_structure/ocean_moai_0', 'tfg:earth/old_shield_volcano_shore')
	event.add('tfg:has_structure/ocean_moai_0', 'tfg:earth/shield_volcano_shore')
	event.add('tfg:has_structure/ocean_moai_0', 'tfg:earth/sunken_shield_volcano')
	event.add('tfg:has_structure/ocean_moai_0', 'tfg:earth/volcanic_oceanic_mountains')
	event.add('tfg:has_structure/ocean_moai_0', 'tfg:earth/volcanic_mountains')

	event.add('tfg:has_structure/illages', 'tfc:plains')
	event.add('tfg:has_structure/illages', 'tfc:hills')
	event.add('tfg:has_structure/illages', 'tfc:rolling_hills')
	event.add('tfg:has_structure/illages', 'tfc:badlands')
	event.add('tfg:has_structure/illages', 'tfc:plateau')
	event.add('tfg:has_structure/illages', 'tfc:old_mountains')

	event.add('tfg:has_structure/illages', 'tfg:earth/burren_plains')
	event.add('tfg:has_structure/illages', 'tfg:earth/burren_plateau')
	event.add('tfg:has_structure/illages', 'tfg:earth/drumlins')
	event.add('tfg:has_structure/illages', 'tfg:earth/hills')
	event.add('tfg:has_structure/illages', 'tfg:earth/inverted_patterned_ground')
	event.add('tfg:has_structure/illages', 'tfg:earth/knob_and_kettle')
	event.add('tfg:has_structure/illages', 'tfg:earth/patterned_ground')
	event.add('tfg:has_structure/illages', 'tfg:earth/plains')
	event.add('tfg:has_structure/illages', 'tfg:earth/plateau')
	event.add('tfg:has_structure/illages', 'tfg:earth/plateau_wide')
	event.add('tfg:has_structure/illages', 'tfg:earth/rocky_plateau')
	event.add('tfg:has_structure/illages', 'tfg:earth/stone_circles')

	event.add('tfg:has_structure/malay_illage', 'tfc:lowlands')
	event.add('tfg:has_structure/malay_illage', 'tfc:salt_marsh')
	event.add('tfg:has_structure/malay_illage', 'tfg:earth/lowlands')
	event.add('tfg:has_structure/malay_illage', 'tfg:earth/salt_marsh')
	event.add('tfg:never_has_structure/malay_illage', '#tfg:has_structure/illages')
	event.add('tfg:never_has_structure/malay_illage', '#tfg:earth/is_true_ocean')
	event.add('tfg:never_has_structure/malay_illage', '#tfg:earth/is_shore_island')
	event.add('tfg:never_has_structure/malay_illage', '#tfg:earth/is_dry')
	event.add('tfg:never_has_structure/malay_illage', '#tfg:earth/is_hill')
	event.add('tfg:never_has_structure/malay_illage', '#tfg:earth/is_karst')
	event.add('tfg:never_has_structure/malay_illage', '#tfg:earth/is_mountain')
	event.add('tfg:never_has_structure/malay_illage', '#tfg:earth/is_sandstone')
	event.add('tfg:never_has_structure/malay_illage', '#tfg:earth/is_volcanic')
	event.add('tfg:never_has_structure/malay_illage', 'tfc:ocean')
	event.add('tfg:never_has_structure/malay_illage', 'tfc:ocean_reef')
	event.add('tfg:never_has_structure/malay_illage', 'tfc:deep_ocean')
	event.add('tfg:never_has_structure/malay_illage', 'tfc:deep_ocean_trench')
	event.add('tfg:never_has_structure/malay_illage', 'tfc:shore')
	event.add('tfg:never_has_structure/malay_illage', 'tfc:hills')
	event.add('tfg:never_has_structure/malay_illage', 'tfc:canyons')

	event.add('tfg:has_structure/illager_camp', 'tfc:badlands')
	event.add('tfg:has_structure/illager_camp', 'tfc:canyons')
	event.add('tfg:has_structure/illager_camp', 'tfc:highlands')
	event.add('tfg:has_structure/illager_camp', 'tfc:hills')
	event.add('tfg:has_structure/illager_camp', 'tfc:inverted_badlands')
	event.add('tfg:has_structure/illager_camp', 'tfc:mountains')
	event.add('tfg:has_structure/illager_camp', 'tfc:oceanic_mountains')
	event.add('tfg:has_structure/illager_camp', 'tfc:old_mountains')
	event.add('tfg:has_structure/illager_camp', 'tfc:plains')
	event.add('tfg:has_structure/illager_camp', 'tfc:plateau')
	event.add('tfg:has_structure/illager_camp', 'tfc:rolling_hills')
	event.add('tfg:has_structure/illager_camp', 'tfc:shore')
	event.add('tfg:has_structure/illager_camp', 'tfc:tidal_flats')
	event.add('tfg:has_structure/illager_camp', 'tfc:volcanic_mountains')
	event.add('tfg:has_structure/illager_camp', 'tfc:volcanic_oceanic_mountains')

	event.add('tfg:has_structure/illager_camp', 'tfg:earth/ancient_shield_volcano')
	event.add('tfg:has_structure/illager_camp', 'tfg:earth/badlands')
	event.add('tfg:has_structure/illager_camp', 'tfg:earth/burren_badlands')
	event.add('tfg:has_structure/illager_camp', 'tfg:earth/burren_badlands_tall')
	event.add('tfg:has_structure/illager_camp', 'tfg:earth/burren_plains')
	event.add('tfg:has_structure/illager_camp', 'tfg:earth/burren_plateau')
	event.add('tfg:has_structure/illager_camp', 'tfg:earth/burren_roche_moutonee')
	event.add('tfg:has_structure/illager_camp', 'tfg:earth/canyons')
	event.add('tfg:has_structure/illager_camp', 'tfg:earth/cenote_canyons')
	event.add('tfg:has_structure/illager_camp', 'tfg:earth/cenote_highlands')
	event.add('tfg:has_structure/illager_camp', 'tfg:earth/cenote_hills')
	event.add('tfg:has_structure/illager_camp', 'tfg:earth/cenote_plains')
	event.add('tfg:has_structure/illager_camp', 'tfg:earth/cenote_plateau')
	event.add('tfg:has_structure/illager_camp', 'tfg:earth/cenote_rolling_hills')
	event.add('tfg:has_structure/illager_camp', 'tfg:earth/coastal_dunes')
	event.add('tfg:has_structure/illager_camp', 'tfg:earth/doline_canyons')
	event.add('tfg:has_structure/illager_camp', 'tfg:earth/doline_highlands')
	event.add('tfg:has_structure/illager_camp', 'tfg:earth/doline_hills')
	event.add('tfg:has_structure/illager_camp', 'tfg:earth/doline_plains')
	event.add('tfg:has_structure/illager_camp', 'tfg:earth/doline_plateau')
	event.add('tfg:has_structure/illager_camp', 'tfg:earth/doline_rolling_hills')
	event.add('tfg:has_structure/illager_camp', 'tfg:earth/dormant_shield_volcano')
	event.add('tfg:has_structure/illager_camp', 'tfg:earth/drumlins')
	event.add('tfg:has_structure/illager_camp', 'tfg:earth/embayments')
	event.add('tfg:has_structure/illager_camp', 'tfg:earth/extinct_shield_volcano')
	event.add('tfg:has_structure/illager_camp', 'tfg:earth/extreme_doline_plateau')
	event.add('tfg:has_structure/illager_camp', 'tfg:earth/grassy_dunes')
	event.add('tfg:has_structure/illager_camp', 'tfg:earth/highlands')
	event.add('tfg:has_structure/illager_camp', 'tfg:earth/hills')
	event.add('tfg:has_structure/illager_camp', 'tfg:earth/inverted_patterned_ground')
	event.add('tfg:has_structure/illager_camp', 'tfg:earth/mountains')
	event.add('tfg:has_structure/illager_camp', 'tfg:earth/mud_flats')
	event.add('tfg:has_structure/illager_camp', 'tfg:earth/oceanic_mountains')
	event.add('tfg:has_structure/illager_camp', 'tfg:earth/old_mountains')
	event.add('tfg:has_structure/illager_camp', 'tfg:earth/old_shield_volcano_shore')
	event.add('tfg:has_structure/illager_camp', 'tfg:earth/patterned_ground')
	event.add('tfg:has_structure/illager_camp', 'tfg:earth/plains')
	event.add('tfg:has_structure/illager_camp', 'tfg:earth/plateau')
	event.add('tfg:has_structure/illager_camp', 'tfg:earth/plateau_wide')
	event.add('tfg:has_structure/illager_camp', 'tfg:earth/rocky_plateau')
	event.add('tfg:has_structure/illager_camp', 'tfg:earth/rolling_hills')
	event.add('tfg:has_structure/illager_camp', 'tfg:earth/salt_flats')
	event.add('tfg:has_structure/illager_camp', 'tfg:earth/setback_cliffs')
	event.add('tfg:has_structure/illager_camp', 'tfg:earth/shield_volcano_shore')
	event.add('tfg:has_structure/illager_camp', 'tfg:earth/shore')
	event.add('tfg:has_structure/illager_camp', 'tfg:earth/stone_circles')
	event.add('tfg:has_structure/illager_camp', 'tfg:earth/tidal_flats')
	event.add('tfg:has_structure/illager_camp', 'tfg:earth/tuyas')
	event.add('tfg:has_structure/illager_camp', 'tfg:earth/volcanic_mountains')
	event.add('tfg:has_structure/illager_camp', 'tfg:earth/volcanic_oceanic_mountains')
	event.add('tfg:has_structure/illager_camp', 'tfg:earth/whorled_canyons')

	event.add('tfg:has_structure/illager_roaming', '#tfg:has_structure/illager_camp')
	event.add('tfg:has_structure/mineshaft', '#tfg:has_structure/illager_camp')

	event.add('tfg:never_has_structure/water', '#tfc:is_lake')
	event.add('tfg:never_has_structure/water', '#tfc:is_ocean')
	event.add('tfg:never_has_structure/water', '#tfc:is_river')
	event.add('tfg:never_has_structure/water', '#tfg:earth/is_lake')
	event.add('tfg:never_has_structure/water', '#tfg:earth/is_ocean')
	event.add('tfg:never_has_structure/water', '#tfg:earth/is_river')

	event.add('tfc_ruins:has_structure/ruin_beach', 'tfg:earth/coastal_dunes')
	event.add('tfc_ruins:has_structure/ruin_beach', 'tfg:earth/embayments')
	event.add('tfc_ruins:has_structure/ruin_beach', 'tfg:earth/shield_volcano_shore')
	event.add('tfc_ruins:has_structure/ruin_beach', 'tfg:earth/shore')
	event.add('tfc_ruins:has_structure/ruin_beach', 'tfg:earth/tidal_flats')

	event.add('tfc_ruins:has_structure/ruin_rich', 'tfg:earth/highlands')
	event.add('tfc_ruins:has_structure/ruin_rich', 'tfg:earth/plateau')
	event.add('tfc_ruins:has_structure/ruin_rich', 'tfg:earth/old_mountains')
	event.add('tfc_ruins:has_structure/ruin_rich', 'tfg:earth/rolling_hills')

	event.add('tfc_ruins:has_structure/ruin_small', 'tfg:earth/badlands')
	event.add('tfc_ruins:has_structure/ruin_small', 'tfg:earth/burren_badlands')
	event.add('tfc_ruins:has_structure/ruin_small', 'tfg:earth/burren_plains')
	event.add('tfc_ruins:has_structure/ruin_small', 'tfg:earth/burren_plateau')
	event.add('tfc_ruins:has_structure/ruin_small', 'tfg:earth/drumlins')
	event.add('tfc_ruins:has_structure/ruin_small', 'tfg:earth/hills')
	event.add('tfc_ruins:has_structure/ruin_small', 'tfg:earth/hoodoos')
	event.add('tfc_ruins:has_structure/ruin_small', 'tfg:earth/inverted_patterned_ground')
	event.add('tfc_ruins:has_structure/ruin_small', 'tfg:earth/knob_and_kettle')
	event.add('tfc_ruins:has_structure/ruin_small', 'tfg:earth/low_canyons')
	event.add('tfc_ruins:has_structure/ruin_small', 'tfg:earth/lowlands')
	event.add('tfc_ruins:has_structure/ruin_small', 'tfg:earth/patterned_ground')
	event.add('tfc_ruins:has_structure/ruin_small', 'tfg:earth/plains')
	event.add('tfc_ruins:has_structure/ruin_small', 'tfg:earth/plateau')
	event.add('tfc_ruins:has_structure/ruin_small', 'tfg:earth/plateau_wide')
	event.add('tfc_ruins:has_structure/ruin_small', 'tfg:earth/rocky_plateau')
	event.add('tfc_ruins:has_structure/ruin_small', 'tfg:earth/rolling_hills')
	event.add('tfc_ruins:has_structure/ruin_small', 'tfg:earth/stone_circles')

	event.add('tfc_ruined_world:has_structure/large_structure', 'tfg:earth/hills')
	event.add('tfc_ruined_world:has_structure/large_structure', 'tfg:earth/plateau')
	event.add('tfc_ruined_world:has_structure/large_structure', 'tfg:earth/plateau_wide')
	event.add('tfc_ruined_world:has_structure/large_structure', 'tfg:earth/plains')
	event.add('tfc_ruined_world:has_structure/large_structure', 'tfg:earth/patterned_ground')
	event.add('tfc_ruined_world:has_structure/large_structure', 'tfg:earth/inverted_patterned_ground')
	event.add('tfc_ruined_world:has_structure/large_structure', 'tfg:earth/mud_flats')
	event.add('tfc_ruined_world:has_structure/large_structure', 'tfg:earth/salt_flats')

	event.add('tfc_ruined_world:has_structure/small_structure', '#tfc_ruined_world:has_structure/large_structure')
	event.add('tfc_ruined_world:has_structure/small_structure', '#tfc_ruins:has_structure/ruin_small')

	event.add('tfc_ruined_world:has_structure/ancient_monument_1', '#tfc_ruined_world:has_structure/large_structure')
	event.add('tfc_ruined_world:has_structure/ancient_monument_2', '#tfc_ruined_world:has_structure/large_structure')
	event.add('tfc_ruined_world:has_structure/castle_1', '#tfc_ruined_world:has_structure/large_structure')
	event.add('tfc_ruined_world:has_structure/castle_2', '#tfc_ruined_world:has_structure/large_structure')
	event.add('tfc_ruined_world:has_structure/limestone_church', '#tfc_ruined_world:has_structure/large_structure')
	event.add('tfc_ruined_world:has_structure/medium_gneiss_church', '#tfc_ruined_world:has_structure/large_structure')
	event.add('tfc_ruined_world:has_structure/small_gneiss_church', '#tfc_ruined_world:has_structure/large_structure')
	event.add('tfc_ruined_world:has_structure/small_limestone_church', '#tfc_ruined_world:has_structure/large_structure')
	event.add('tfc_ruined_world:has_structure/small_limestone_church_2', '#tfc_ruined_world:has_structure/large_structure')
	event.add('tfc_ruined_world:has_structure/tower_1', '#tfc_ruined_world:has_structure/small_structure')
	event.add('tfc_ruined_world:has_structure/tower_2', '#tfc_ruined_world:has_structure/small_structure')
	event.add('tfc_ruined_world:has_structure/tower_3', '#tfc_ruined_world:has_structure/small_structure')
	event.add('tfc_ruined_world:has_structure/tower_4', '#tfc_ruined_world:has_structure/small_structure')
	event.add('tfc_ruined_world:has_structure/tower_5', '#tfc_ruined_world:has_structure/small_structure')
	event.add('tfc_ruined_world:has_structure/towerhouse_1', '#tfc_ruined_world:has_structure/small_structure')
	event.add('tfc_ruined_world:has_structure/towerhouse_2', '#tfc_ruined_world:has_structure/small_structure')

	// Kaolin
	event.add("tfc:kaolin_clay_spawns_in", "tfc:rolling_hills");

	event.add("tfc:kaolin_clay_spawns_in", "tfg:earth/rolling_hills");
	event.add("tfc:kaolin_clay_spawns_in", "tfg:earth/highlands");
	event.add("tfc:kaolin_clay_spawns_in", "tfg:earth/plateau");
	event.add("tfc:kaolin_clay_spawns_in", "tfg:earth/plateau_wide");
	event.add("tfc:kaolin_clay_spawns_in", "tfg:earth/old_mountains");
	event.add("tfc:kaolin_clay_spawns_in", "tfg:earth/tower_karst_hills");
	event.add("tfc:kaolin_clay_spawns_in", "tfg:earth/tower_karst_highlands");
	event.add("tfc:kaolin_clay_spawns_in", "tfg:earth/extreme_doline_plateau");
	event.add("tfc:kaolin_clay_spawns_in", "tfg:earth/extreme_doline_mountains");
	event.add("tfc:kaolin_clay_spawns_in", "tfg:earth/doline_rolling_hills");
	event.add("tfc:kaolin_clay_spawns_in", "tfg:earth/doline_highlands");
	event.add("tfc:kaolin_clay_spawns_in", "tfg:earth/doline_plateau");
	event.add("tfc:kaolin_clay_spawns_in", "tfg:earth/cenote_rolling_hills");
	event.add("tfc:kaolin_clay_spawns_in", "tfg:earth/cenote_highlands");
	event.add("tfc:kaolin_clay_spawns_in", "tfg:earth/cenote_plateau");
	event.add("tfc:kaolin_clay_spawns_in", "tfg:earth/shilin_highlands");
	event.add("tfc:kaolin_clay_spawns_in", "tfg:earth/shilin_plateau");
	event.add("tfc:kaolin_clay_spawns_in", "tfg:earth/active_shield_volcano");
	event.add("tfc:kaolin_clay_spawns_in", "tfg:earth/dormant_shield_volcano");
	event.add("tfc:kaolin_clay_spawns_in", "tfg:earth/extinct_shield_volcano");
	event.add("tfc:kaolin_clay_spawns_in", "tfg:earth/ancient_shield_volcano");
	event.add("tfc:kaolin_clay_spawns_in", "tfg:earth/ice_sheet_shield_volcano");
	event.add("tfc:kaolin_clay_spawns_in", "tfg:earth/glaciated_shield_volcano");
	event.add("tfc:kaolin_clay_spawns_in", "tfg:earth/sunken_shield_volcano");

	global.TFC_BIOMES.forEach(biome => {
		event.add('tfg:overworld_biomes', biome);
	})
	global.NEW_TFC_BIOMES.forEach(biome => {
		event.add('tfg:overworld_biomes', biome);
	})

	event.add('waves:has_waves', '#tfg:earth/is_ocean');
}

function registerTFGOverworldPlacedFeatures(event) {

	// Rose quartz
	// Old worldgen
	event.add('tfc:in_biome/surface_decoration/ocean', 'tfg:earth/rose_quartz/rose_quartz')
	event.add('tfc:in_biome/surface_decoration/ocean_reef', 'tfg:earth/rose_quartz/rose_quartz')
	event.add('tfc:in_biome/surface_decoration/deep_ocean', 'tfg:earth/rose_quartz/rose_quartz')
	event.add('tfc:in_biome/surface_decoration/deep_ocean_trench', 'tfg:earth/rose_quartz/rose_quartz')
	event.add('tfc:in_biome/surface_decoration/shore', 'tfg:earth/rose_quartz/rose_quartz')
	event.add('tfc:in_biome/surface_decoration/tidal_flats', 'tfg:earth/rose_quartz/rose_quartz')
	event.add('tfc:in_biome/surface_decoration/lowlands', 'tfg:earth/rose_quartz/rose_quartz')
	event.add('tfc:in_biome/surface_decoration/salt_marsh', 'tfg:earth/rose_quartz/rose_quartz')
	event.add('tfc:in_biome/surface_decoration/plains', 'tfg:earth/rose_quartz/rose_quartz')
	event.add('tfc:in_biome/surface_decoration/lake', 'tfg:earth/rose_quartz/rose_quartz')
	// Mew worldgen
	event.add('tfg:in_biome/surface_decoration/ice_sheet', 'tfg:earth/rose_quartz/rose_quartz')
	event.add('tfg:in_biome/surface_decoration/ice_sheet_mountains', 'tfg:earth/rose_quartz/rose_quartz')
	event.add('tfg:in_biome/surface_decoration/ice_sheet_oceanic', 'tfg:earth/rose_quartz/rose_quartz')
	event.add('tfg:in_biome/surface_decoration/ice_sheet_oceanic_mountains', 'tfg:earth/rose_quartz/rose_quartz')
	event.add('tfg:in_biome/surface_decoration/ice_sheet_shield_volcano', 'tfg:earth/rose_quartz/rose_quartz')
	event.add('tfg:in_biome/surface_decoration/ice_sheet_shore', 'tfg:earth/rose_quartz/rose_quartz')
	event.add('tfg:in_biome/surface_decoration/ice_sheet_tuyas', 'tfg:earth/rose_quartz/rose_quartz')
	event.add('tfg:in_biome/surface_decoration/subglacial_lake', 'tfg:earth/rose_quartz/rose_quartz')
	event.add('tfg:in_biome/surface_decoration/glaciated_mountains', 'tfg:earth/rose_quartz/rose_quartz')
	event.add('tfg:in_biome/surface_decoration/glacited_oceanic_mountains', 'tfg:earth/rose_quartz/rose_quartz')
	event.add('tfg:in_biome/surface_decoration/glacited_shield_volcano', 'tfg:earth/rose_quartz/rose_quartz')

	// Tarkianite
	event.add('tfc:in_biome/veins', 'tfg:earth/vein/normal_tarkianite')
	event.add('tfc:in_biome/veins', 'tfg:earth/vein/desert_oilsands')

	// Add back the non-ore ones
	event.add("tfc:in_biome/veins", "tfc:vein/gravel");
	event.add("tfc:in_biome/veins", "tfc:vein/kaolin_disc");
	event.add("tfc:in_biome/veins", "tfc:vein/granite_dike");
	event.add("tfc:in_biome/veins", "tfc:vein/diorite_dike");
	event.add("tfc:in_biome/veins", "tfc:vein/gabbro_dike");

	// Geodes
	event.add("tfc:in_biome/veins", "tfg:earth/geode/amethyst");
	event.add("tfc:in_biome/veins", "tfg:earth/geode/barite");
	event.add("tfc:in_biome/veins", "tfg:earth/geode/calcite");
	event.add("tfc:in_biome/veins", "tfg:earth/geode/gypsum");
	event.add("tfc:in_biome/veins", "tfg:earth/geode/opal");
	event.add("tfc:in_biome/veins", "tfg:earth/geode/pyrite");
	event.add("tfc:in_biome/veins", "tfg:earth/geode/red_garnet");

	// Crops
	event.add("tfc:feature/crops", "tfg:earth/crop/sunflower_patch");
	event.add("tfc:feature/crops", "tfg:earth/crop/rapeseed_patch");
	event.add("tfc:feature/crops", "tfg:earth/crop/flax_patch");
	event.add("tfc:feature/crops", "tfg:earth/crop/radish_patch");
	event.add("tfc:feature/crops", "tfg:earth/crop/lentil_patch");
	event.add("tfc:feature/crops", "tfg:earth/crop/cucumber_patch");
	// Herbs and spices
	event.add("tfc:feature/crops", "tfg:earth/crop/basil_patch");
	event.add("tfc:feature/crops", "tfg:earth/crop/bay_laurel_patch");
	event.add("tfc:feature/crops", "tfg:earth/crop/cardamom_patch");
	event.add("tfc:feature/crops", "tfg:earth/crop/cilantro_patch");
	event.add("tfc:feature/crops", "tfg:earth/crop/cumin_patch");
	event.add("tfc:feature/crops", "tfg:earth/crop/oregano_patch");
	event.add("tfc:feature/crops", "tfg:earth/crop/pimento_patch");
	event.add("tfc:feature/crops", "tfg:earth/crop/vanilla_patch");
	// TODO: add mustard

	// Other decoration
	// Old worldgen
	event.add("tfc:in_biome/underground_decoration", "tfg:glow_lichen");
	event.add("tfc:in_biome/underground_decoration", "tfg:earth/sulfur_patch");
	event.add("tfc:in_biome/underground_decoration", "tfg:earth/oil_spout");
	event.add("tfc:in_biome/underground_decoration", "tfg:earth/flint_patch");
	event.add("tfc:in_biome/underground_decoration", "tfg:earth/sand");
	// New worldgen
	event.add("tfg:in_biome/underground_decoration", "tfg:glow_lichen");
	event.add("tfg:in_biome/underground_decoration", "tfg:earth/sulfur_patch");
	event.add("tfg:in_biome/underground_decoration", "tfg:earth/oil_spout");
	event.add("tfg:in_biome/underground_decoration", "tfg:earth/flint_patch");
	event.add("tfg:in_biome/underground_decoration", "tfg:earth/sand");

	// Volcanoes
	event.add("tfg:feature/volcanoes", "tfg:earth/volcano/random_cinder_cone");

	event.add("tfg:feature/tuyas", "tfg:earth/volcano/tuya_smoke");
	event.add("tfg:feature/tuyas", "tfg:earth/volcano/tuya_sulfur_patch");
	event.add("tfg:feature/tuyas", "tfg:earth/volcano/tuya_ash_pile");

	event.add("tfg:feature/shield_volcanoes", "tfg:earth/volcano/sulfur_patch");
	event.add("tfg:feature/shield_volcanoes", "tfg:earth/volcano/volcanic_ash_pile");
	event.add("tfg:in_biome/surface_decoration/active_shield_volcano", "tfg:earth/volcano/volcano_smoke_random");

	// Fluid veins
	event.add("tfc:in_biome/underground_structures", "tfg:earth/fluid_vein/oil_spout_and_sands");
	event.add("tfc:in_biome/underground_structures", "tfg:earth/fluid_vein/spring_water");
	event.add("tfc:in_biome/underground_structures", "tfg:earth/fluid_vein/oil_ocean");
	event.add("tfc:in_biome/underground_structures", "tfg:earth/fluid_vein/oil_light_ocean");
	event.add("tfc:in_biome/underground_structures", "tfg:earth/fluid_vein/oil_medium_ocean");
	event.add("tfc:in_biome/underground_structures", "tfg:earth/fluid_vein/oil_heavy_ocean");
	event.add("tfc:in_biome/underground_structures", "tfg:earth/fluid_vein/oil_tar_spring");
	event.add("tfc:in_biome/underground_structures", "tfg:earth/fluid_vein/oil_tar_light_spring");
	event.add("tfc:in_biome/underground_structures", "tfg:earth/fluid_vein/oil_tar_medium_spring");
	event.add("tfc:in_biome/underground_structures", "tfg:earth/fluid_vein/oil_tar_heavy_spring");
	event.add("tfc:in_biome/underground_structures", "tfg:earth/fluid_vein/gas_vent");
	event.add("tfc:in_biome/underground_structures", "tfg:earth/fluid_vein/gas_vent_ocean");

	// Remove hot springs from old worldgen biomes
	event.remove("tfc:in_biome/large_features/old_mountains", "tfc:random_active_hot_spring")
	event.remove("tfc:in_biome/large_features/volcanic_mountains", "tfc:random_active_hot_spring")
	event.remove("tfc:in_biome/large_features/canyons", "tfc:random_active_hot_spring")

	// Palm Fruits
	/** @param {{Biome[]}} */
	const palmFruitBiomes = [
		//TFG
		'tfg:in_biome/large_features/coastal_dunes',
		'tfg:in_biome/large_features/embayments',
		'tfg:in_biome/large_features/old_shield_volcano_shore',
		'tfg:in_biome/large_features/sea_stacks',
		'tfg:in_biome/large_features/setback_cliffs',
		'tfg:in_biome/large_features/shore',
		'tfg:in_biome/large_features/tidal_flats',
		// TFC
		'tfc:in_biome/large_features/shore',
		'tfc:in_biome/large_features/tidal_flats'
	];

	palmFruitBiomes.forEach(biome => {
		event.add(biome, 'tfg:earth/crop/palm_tree/coconut_patch');
		event.add(biome, 'tfg:earth/crop/palm_tree/date_patch');
	});

	// Jellies
	const herbalAndPhosJellies = [
		'tfg:in_biome/surface_decoration/active_shield_volcano',
		'tfg:in_biome/surface_decoration/ancient_shield_volcano',
		'tfg:in_biome/surface_decoration/badlands',
		'tfg:in_biome/surface_decoration/burren_badlands',
		'tfg:in_biome/surface_decoration/burren_badlands_tall',
		'tfg:in_biome/surface_decoration/burren_plains',
		'tfg:in_biome/surface_decoration/burren_plateau',
		'tfg:in_biome/surface_decoration/burren_roche_moutonee',
		'tfg:in_biome/surface_decoration/buttes',
		'tfg:in_biome/surface_decoration/canyons',
		'tfg:in_biome/surface_decoration/cenote_canyons',
		'tfg:in_biome/surface_decoration/cenote_highlands',
		'tfg:in_biome/surface_decoration/cenote_hills',
		'tfg:in_biome/surface_decoration/cenote_plains',
		'tfg:in_biome/surface_decoration/cenote_plateau',
		'tfg:in_biome/surface_decoration/cenote_rolling_hills',
		'tfg:in_biome/surface_decoration/doline_canyons',
		'tfg:in_biome/surface_decoration/doline_highlands',
		'tfg:in_biome/surface_decoration/doline_hills',
		'tfg:in_biome/surface_decoration/doline_plains',
		'tfg:in_biome/surface_decoration/doline_plateau',
		'tfg:in_biome/surface_decoration/doline_rolling_hills',
		'tfg:in_biome/surface_decoration/dormant_shield_volcano',
		'tfg:in_biome/surface_decoration/drumlins',
		'tfg:in_biome/surface_decoration/extinct_shield_volcano',
		'tfg:in_biome/surface_decoration/extreme_doline_mountains',
		'tfg:in_biome/surface_decoration/extreme_doline_plateau',
		'tfg:in_biome/surface_decoration/glacially_carved_mountains',
		'tfg:in_biome/surface_decoration/glacially_carved_oceanic_mountains',
		'tfg:in_biome/surface_decoration/highlands',
		'tfg:in_biome/surface_decoration/hills',
		'tfg:in_biome/surface_decoration/hoodoos',
		'tfg:in_biome/surface_decoration/inverted_patterned_ground',
		'tfg:in_biome/surface_decoration/knob_and_kettle',
		'tfg:in_biome/surface_decoration/low_canyons',
		'tfg:in_biome/surface_decoration/lowlands',
		'tfg:in_biome/surface_decoration/mesas',
		'tfg:in_biome/surface_decoration/mountains',
		'tfg:in_biome/surface_decoration/mud_flats',
		'tfg:in_biome/surface_decoration/oceanic_mountains',
		'tfg:in_biome/surface_decoration/old_mountains',
		'tfg:in_biome/surface_decoration/patterned_ground',
		'tfg:in_biome/surface_decoration/plains',
		'tfg:in_biome/surface_decoration/plateau',
		'tfg:in_biome/surface_decoration/plateau_wide',
		'tfg:in_biome/surface_decoration/rocky_plateau',
		'tfg:in_biome/surface_decoration/rolling_hills',
		'tfg:in_biome/surface_decoration/salt_flats',
		'tfg:in_biome/surface_decoration/salt_marsh',
		'tfg:in_biome/surface_decoration/shilin_canyons',
		'tfg:in_biome/surface_decoration/shilin_highlands',
		'tfg:in_biome/surface_decoration/shilin_hills',
		'tfg:in_biome/surface_decoration/shilin_plains',
		'tfg:in_biome/surface_decoration/shilin_plateau',
		'tfg:in_biome/surface_decoration/stair_step_canyons',
		'tfg:in_biome/surface_decoration/stone_circles',
		'tfg:in_biome/surface_decoration/terrace_upper',
		'tfg:in_biome/surface_decoration/tower_karst_canyons',
		'tfg:in_biome/surface_decoration/tower_karst_highlands',
		'tfg:in_biome/surface_decoration/tower_karst_hills',
		'tfg:in_biome/surface_decoration/tower_karst_plains',
		'tfg:in_biome/surface_decoration/tuyas',
		'tfg:in_biome/surface_decoration/volcanic_mountains',
		'tfg:in_biome/surface_decoration/volcanic_oceanic_mountains',
		'tfg:in_biome/surface_decoration/whorled_canyons'
	];
	herbalAndPhosJellies.forEach(biome => {
		event.add(biome, "tfg:earth/entity/herbal_jellie");
		event.add(biome, "tfg:earth/entity/phosphorum_jellie");
	})

	const rockJellies = [
		"tfg:in_biome/surface_decoration/mountains",
		"tfg:in_biome/surface_decoration/old_mountains",
		"tfg:in_biome/surface_decoration/oceanic_mountains",
		"tfg:in_biome/surface_decoration/volcanic_mountains",
		"tfg:in_biome/surface_decoration/volcanic_oceanic_mountains",
		"tfg:in_biome/surface_decoration/extreme_doline_mountains",
		"tfg:in_biome/surface_decoration/ice_sheet_mountains",
		"tfg:in_biome/surface_decoration/ice_sheet_oceanic_mountains",
		"tfg:in_biome/surface_decoration/ice_shee_mountains_edge",
		"tfg:in_biome/surface_decoration/ice_sheet_oceanic_mountains_edge",
		"tfg:in_biome/surface_decoration/glaciated_mountains",
		"tfg:in_biome/surface_decoration/glaciated_oceanic_mountains",
		"tfg:in_biome/surface_decoration/glacially_carved_mountains",
		"tfg:in_biome/surface_decoration/glacially_carved_oceanic_mountains",
		"tfg:in_biome/surface_decoration/canyons",
		"tfg:in_biome/surface_decoration/active_shield_volcano",
		"tfg:in_biome/surface_decoration/dormant_shield_volcano",
		"tfg:in_biome/surface_decoration/extinct_shield_volcano",
		"tfg:in_biome/surface_decoration/ancient_shield_volcano",
		"tfg:in_biome/surface_decoration/sunken_shield_volcano",
		"tfg:in_biome/surface_decoration/shield_volcano_shore",
		"tfg:in_biome/surface_decoration/old_shield_volcano_shore",
		"tfg:in_biome/surface_decoration/ice_sheet_shield_volcano",
		"tfg:in_biome/surface_decoration/ice_sheet_tuyas",
		"tfg:in_biome/surface_decoration/ice_sheet_tuyas_edge",
		"tfg:in_biome/surface_decoration/glaciated_shield_volcano",
		"tfg:in_biome/surface_decoration/tuyas"
	];
	rockJellies.forEach(biome => {
		event.add(biome, "tfg:earth/entity/rock_jellie");
	})
}

function registerTFGOverworldEntityTypeTags(event) {

	// Tag used by TFC to control monsters spawning on the surface
	event.add('tfc:vanilla_monsters', 'endermanoverhaul:flower_fields_enderman')
	event.add('tfc:vanilla_monsters', 'minecraft:enderman')
	event.add('tfc:vanilla_monsters', 'minecraft:husk')
	event.add('tfc:vanilla_monsters', 'minecraft:drowned')
	event.add('tfc:vanilla_monsters', 'minecraft:slime')

	event.add('tfc:deals_crushing_damage', 'minecraft:husk')
	event.add('tfc:deals_crushing_damage', 'minecraft:drowned')
	event.add('tfc:deals_crushing_damage', 'minecraft:slime')
	event.add('tfc:deals_slashing_damage', 'minecraft:enderman')

	event.add('tfc:zombies', 'minecraft:drowned')
	event.add('tfc:zombies', 'minecraft:zombified_piglin')

	event.add('tfg:slimes', 'minecraft:slime')
	event.add('tfg:slimes', 'minecraft:magma_cube')
	event.add('tfg:slimes', '#jellies:jellie')

	// Takes no damage from cacti
	event.add('tfg:ignores_cacti', 'tfg:jerboa')
	event.add('tfg:ignores_cacti', 'tfc:horse')
	event.add('tfg:ignores_cacti', 'tfc:donkey')
	event.add('tfg:ignores_cacti', 'tfc:mule')
	event.add('tfg:ignores_cacti', 'tfg:dromedary_camel')
	event.add('tfg:ignores_cacti', 'tfg:bactrian_camel')
	event.add('tfg:ignores_cacti', 'tfg:rnr_plow')
	global.TFC_WOOD_TYPES.forEach(wood => {
		event.add('tfg:ignores_cacti', `tfcastikorcarts:animal_cart/${wood}`)
		event.add('tfg:ignores_cacti', `tfcastikorcarts:supply_cart/${wood}`)
		event.add('tfg:ignores_cacti', `tfcastikorcarts:plow/${wood}`)
	})

	event.add('tfc:camels', 'tfg:dromedary_camel')
	event.add('tfc:camels', 'tfg:bactrian_camel')

	event.add('tfc:amphibious_creatures', 'tfg:leopard_seal')
	event.add('tfc:spawns_on_cold_blocks', 'tfg:leopard_seal')
	event.add('tfc:land_predators', 'tfg:leopard_seal')

	event.add('tfc:hunted_by_ocean_predators', 'tfg:leopard_seal')
	event.add('tfc:hunted_by_ocean_predators', 'tfc:penguin')
	event.add('tfc:hunted_by_ocean_predators', 'tfc:turtle')

	event.add('tfc:land_prey', 'tfg:leopard_seal')
	event.add('tfc:land_prey', 'tfg:dromedary_camel')
	event.add('tfc:land_prey', 'tfg:bactrian_camel')
	event.add('tfc:land_prey', '#jellies:jellie')

	event.add('tfc:hunted_by_dogs', 'tfg:jerboa')
	event.add('tfc:hunted_by_dogs', 'tfg:lemming')
	event.add('tfc:hunted_by_dogs', 'tfg:mongoose')
	event.add('tfc:hunted_by_cats', 'tfg:jerboa')
	event.add('tfc:hunted_by_cats', 'tfg:lemming')
	event.add('tfc:hunted_by_cats', 'tfg:mongoose')
	event.add('tfc:land_prey', 'tfg:jerboa')
	event.add('tfc:land_prey', 'tfg:lemming')
	event.add('tfc:land_prey', 'tfg:mongoose')
	event.add('tfg:tiny_animals', 'tfc:rat')
	event.add('tfg:tiny_animals', 'tfg:jerboa')
	event.add('tfg:tiny_animals', 'tfg:lemming')
	event.add('tfg:tiny_animals', 'tfg:mongoose')

	event.add('tfg:not_rammed_by_rammers', '#tfc:bubble_column_immune')
	event.add('tfg:not_rammed_by_rammers', '#tfg:tiny_animals')
	event.add('tfg:not_rammed_by_rammers', 'tfc:frog')

	event.add('tfg:ramming_animals', 'tfc:boar')
	event.add('tfg:ramming_animals', 'tfc:moose')
	event.add('tfg:ramming_animals', 'tfc:wildebeest')
	event.add('tfg:ramming_animals', 'tfg:bison')
}