"use strict";

function registerTFGGeneralWorldgenItemTags(event) {

	// Actually "layers", can't rename them without screwing with peoples' worlds
	event.add('c:hidden_from_recipe_viewers', 'tfg:ash_pile')
	event.add('c:hidden_from_recipe_viewers', 'tfg:pile/black_sand')
	event.add('c:hidden_from_recipe_viewers', 'tfg:pile/brown_sand')
	event.add('c:hidden_from_recipe_viewers', 'tfg:pile/green_sand')
	event.add('c:hidden_from_recipe_viewers', 'tfg:pile/pink_sand')
	event.add('c:hidden_from_recipe_viewers', 'tfg:pile/red_sand')
	event.add('c:hidden_from_recipe_viewers', 'tfg:pile/white_sand')
	event.add('c:hidden_from_recipe_viewers', 'tfg:pile/yellow_sand')
	event.add('c:hidden_from_recipe_viewers', 'tfg:pile/mars_sand')
	event.add('c:hidden_from_recipe_viewers', 'tfg:pile/moon_sand')
	event.add('c:hidden_from_recipe_viewers', 'tfg:pile/venus_sand')
	event.add('c:hidden_from_recipe_viewers', 'tfg:pile/hematitic_sand')

	// Actually "piles", the kind that can hide plants inside them
	event.add('c:hidden_from_recipe_viewers', 'tfg:pile/mars_sand_covering')
	event.add('c:hidden_from_recipe_viewers', 'tfg:pile/venus_sand_covering')
	event.add('c:hidden_from_recipe_viewers', 'tfg:pile/hematitic_sand_covering')

	event.add('minecraft:wart_blocks', 'ad_astra:aeronos_cap')
	event.add('minecraft:wart_blocks', 'ad_astra:strophar_cap')
	event.add('minecraft:wart_blocks', 'minecraft:mushroom_stem')
	event.add('tfc:compost_greens', 'minecraft:nether_wart_block')
	event.add('tfc:compost_greens', 'minecraft:warped_wart_block')

	event.add("tfg:softwood", `#tfg:araucaria_logs`);
	event.add("tfg:stripped_softwood", `tfg:wood/stripped_log/araucaria`);
	event.add("tfg:stripped_softwood", `tfg:wood/stripped_wood/araucaria`);
	event.add("tfg:softwood_supports", `tfg:wood/support/araucaria`);
	event.add('tfc:makes_tannin', '#tfg:araucaria_logs')

	event.add("tfg:hardwood", `#tfg:mahoe_logs`);
	event.add("tfg:stripped_hardwood", `tfg:wood/stripped_log/mahoe`);
	event.add("tfg:stripped_hardwood", `tfg:wood/stripped_wood/mahoe`);
	event.add("tfg:hardwood_supports", `tfg:wood/support/mahoe`);
	event.add('tfc:makes_tannin', '#tfg:mahoe_logs')

	event.add("tfg:hardwood", `#tfg:beech_logs`);
	event.add("tfg:stripped_hardwood", `tfg:wood/stripped_log/beech`);
	event.add("tfg:stripped_hardwood", `tfg:wood/stripped_wood/beech`);
	event.add("tfg:hardwood_supports", `tfg:wood/support/beech`);
}

function registerTFGGeneralWorldgenBlockTags(event) {

	event.add('tfc:breaks_when_isolated', 'minecraft:gilded_blackstone')
	event.add('tfc:bloomery_insulation', 'minecraft:gilded_blackstone');
	event.add('tfc:forge_insulation', 'minecraft:gilded_blackstone');

	// Ores
	global.ORE_BEARING_STONES.forEach(stone => {
		event.add("minecraft:mineable/pickaxe", `#forge:ores_in_ground/${stone}`);
		event.add("tfc:can_collapse", `#forge:ores_in_ground/${stone}`);
		event.add("tfc:can_start_collapse", `#forge:ores_in_ground/${stone}`);
		event.add("tfc:can_trigger_collapse", `#forge:ores_in_ground/${stone}`);
	})

	global.SAND_COLORS.forEach(color => {
		event.add("minecraft:mineable/shovel", `#forge:ores_in_ground/${color}_sand`);
		event.add("minecraft:needs_stone_tool", `#forge:ores_in_ground/${color}_sand`);
		event.add("tfc:can_landslide", `#forge:ores_in_ground/${color}_sand`);
	})

	event.add("c:hidden_from_recipe_viewers", "#forge:ores");
    event.add("tfc:monster_spawns_on", "#forge:ores");
    event.add("tfc:prospectable", "#forge:ores");

	event.add("tfc:can_collapse", "#forge:raw_ore_blocks");
	event.add("tfc:can_start_collapse", "#forge:raw_ore_blocks");
	event.add("tfc:can_trigger_collapse", "#forge:raw_ore_blocks");
	event.add("c:hidden_from_recipe_viewers", "#forge:raw_ore_blocks");
    event.add("tfc:monster_spawns_on", "#forge:raw_ore_blocks");
    event.add("tfc:prospectable", "#forge:raw_ore_blocks");
	
    event.add("tfc:monster_spawns_on", "tfg:halite");
    event.add("tfc:monster_spawns_on", "tfg:hardened_clay");
    event.add("tfc:monster_spawns_on", "tfg:rock/raw/geyserite");
    event.add("tfc:monster_spawns_on", "minecraft:calcite");
    event.add("tfc:monster_spawns_on", "tfg:rock/glauberite");
    event.add("tfc:monster_spawns_on", "tfg:rock/aragonite");

    event.add("minecraft:animals_spawnable_on", "tfg:halite");
    event.add("minecraft:animals_spawnable_on", "tfg:hardened_clay");
    event.add("minecraft:animals_spawnable_on", "tfg:rock/raw/geyserite");
    event.add("minecraft:animals_spawnable_on", "minecraft:calcite");
    event.add("minecraft:animals_spawnable_on", "tfg:rock/glauberite");
    event.add("minecraft:animals_spawnable_on", "tfg:rock/aragonite");

	event.add('forge:stone', 'tfg:halite')
	event.add('forge:stone', 'tfg:gilsonite')
	event.add('forge:stone', 'tfg:rock/glauberite')
	event.add('forge:stone', 'tfg:rock/aragonite')
	event.add('forge:stone', 'minecraft:calcite')
	event.add('forge:stone', 'ad_astra:conglomerate')
	event.add('forge:stone', 'ae2:sky_stone_block')

	// Let GT indicators be covered by snow
	forEachMaterial((material) => {
		if (material.hasProperty(PropertyKey.ORE)) {
			const indicator = `gtceu:${material.getName()}_indicator`;

			event.add("tfg:dust_ore_indicators", indicator);
			event.add("tfc:can_be_snow_piled", indicator);
			event.add("tfc:can_be_ice_piled", indicator);

			if (material.hasProperty(PropertyKey.GEM)) {
				const bud = `gtceu:${material.getName()}_bud_indicator`;

				event.add("tfg:bud_ore_indicators", bud);
				event.add("tfc:can_be_snow_piled", bud);
				event.add("tfc:can_be_ice_piled", bud);

				event.add("minecraft:mineable/pickaxe", bud);
			}
		}
	});

	event.add('tfg:magma', 'minecraft:magma_block');
	global.TFC_MAGMA_BLOCKS.forEach(magma => {
        event.add('tfg:magma', magma)
    })
	// TFG magmas are handled via core datagen

	event.add('tfc:can_landslide', '#forge:sand')

	event.add('minecraft:mushroom_grow_block', '#tfc:dirt')
	event.add('minecraft:mushroom_grow_block', '#tfc:grass')
	event.add('minecraft:mushroom_grow_block', '#forge:sand')
	event.add('minecraft:mushroom_grow_block', '#forge:gravel')

	event.add('minecraft:mineable/shovel', 'tfg:ash_pile')
	event.add('minecraft:mineable/shovel', 'tfg:pile/black_sand')
	event.add('minecraft:mineable/shovel', 'tfg:pile/white_sand')
	event.add('minecraft:mineable/shovel', 'tfg:pile/brown_sand')
	event.add('minecraft:mineable/shovel', 'tfg:pile/red_sand')
	event.add('minecraft:mineable/shovel', 'tfg:pile/yellow_sand')
	event.add('minecraft:mineable/shovel', 'tfg:pile/pink_sand')
	event.add('minecraft:mineable/shovel', 'tfg:pile/green_sand')
	event.add('minecraft:mineable/shovel', 'tfg:pile/moon_sand')
	event.add('minecraft:mineable/shovel', 'tfg:pile/mars_sand')
	event.add('minecraft:mineable/shovel', 'tfg:pile/venus_sand')
	event.add('minecraft:mineable/shovel', 'tfg:pile/hematitic_sand')
	event.add('minecraft:mineable/shovel', 'tfg:pile/mars_sand_covering')
	event.add('minecraft:mineable/shovel', 'tfg:pile/venus_sand_covering')
	event.add('minecraft:mineable/shovel', 'tfg:pile/hematitic_sand_covering')
	event.add('minecraft:mineable/shovel', 'tfg:pile/volcanic_ash')

	event.add('minecraft:mineable/pickaxe', 'tfg:halite')

	event.add('minecraft:replaceable', 'tfg:ash_pile')
	event.add('minecraft:replaceable', 'tfg:pile/black_sand')
	event.add('minecraft:replaceable', 'tfg:pile/white_sand')
	event.add('minecraft:replaceable', 'tfg:pile/brown_sand')
	event.add('minecraft:replaceable', 'tfg:pile/red_sand')
	event.add('minecraft:replaceable', 'tfg:pile/yellow_sand')
	event.add('minecraft:replaceable', 'tfg:pile/pink_sand')
	event.add('minecraft:replaceable', 'tfg:pile/green_sand')
	event.add('minecraft:replaceable', 'tfg:pile/moon_sand')
	event.add('minecraft:replaceable', 'tfg:pile/mars_sand')
	event.add('minecraft:replaceable', 'tfg:pile/venus_sand')
	event.add('minecraft:replaceable', 'tfg:pile/hematitic_sand')
	event.add('minecraft:replaceable', 'tfg:pile/mars_sand_covering')
	event.add('minecraft:replaceable', 'tfg:pile/venus_sand_covering')
	event.add('minecraft:replaceable', 'tfg:pile/hematitic_sand_covering')
	event.add('minecraft:replaceable', 'tfg:pile/volcanic_ash')

	event.add('minecraft:replaceable', '#tfc:loose_rocks')
	
	event.add('create:non_movable', 'lootr:lootr_chest')
	event.add('buildinggadgets2:deny', 'lootr:lootr_chest')
	event.add('ae2:blacklisted/spatial', 'lootr:lootr_chest')
	event.add('matter_manipulator:immovable', 'lootr:lootr_chest')
}
