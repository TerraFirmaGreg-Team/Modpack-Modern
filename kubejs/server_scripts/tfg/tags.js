"use strict";

const forEachTFGRopeLadderVariant = (callback) => {
	global.TFG_NEW_WOOD_TYPES.forEach(wood => callback(`tfg:wood/rope_ladder/${wood.name}`))
	global.WAB_WOOD.forEach(wood => callback(`tfg:wood/rope_ladder/${wood.name}`))
	global.AD_ASTRA_WOOD.forEach(wood => callback(`tfg:wood/rope_ladder/${wood.name}`))
	global.BENEATH_WOOD_TYPES.forEach(wood => callback(`tfg:wood/rope_ladder/${wood}`))
	global.AFC_WOOD_TYPES.forEach(wood => callback(`tfg:wood/rope_ladder/${wood}`))
	global.TFC_WOOD_TYPES.forEach(wood => callback(`tfg:wood/rope_ladder/${wood}`))
}

const registerTFGItemTags = (event) => {

	registerTFGTrimItemTags(event)
	registerTFGFacadeWhitelistItemTags(event)
	registerTFGStoneItemTags(event)
	registerTFGFoodItemTags(event);
	registerTFGMedicineItemTags(event);
	registerTFGPrimitiveItemTags(event)
	registerTFGEquipmentItemTags(event);
	registerTFGRailgunItemTags(event)
	registerTFGRocketItemTags(event)
	registerTFGGeneralWorldgenItemTags(event);
	registerTFGOverworldItemTags(event);
	registerTFGBeneathItemTags(event)
	registerTFGMoonItemTags(event)
	registerTFGMarsItemTags(event)
	registerTFGVenusItemTags(event)
	registerTFGAquaponicsItemTags(event)
	registerTFGMaterialItemTags(event)
	registerTFGMaterialHiddenPipesTags(event)
	
	// Base Roof 
	event.add('mcw_tfc_aio:roofs', 'mcw_tfc_aio:roofs/base_roofs/base_attic_roof')
	event.add('mcw_tfc_aio:roofs', 'mcw_tfc_aio:roofs/base_roofs/base_lower_roof')
	event.add('mcw_tfc_aio:roofs', 'mcw_tfc_aio:roofs/base_roofs/base_roof')
	event.add('mcw_tfc_aio:roofs', 'mcw_tfc_aio:roofs/base_roofs/base_steep_roof')
	event.add('mcw_tfc_aio:roofs', 'mcw_tfc_aio:roofs/base_roofs/base_upper_lower_roof')
	event.add('mcw_tfc_aio:roofs', 'mcw_tfc_aio:roofs/base_roofs/base_upper_steep_roof')

	// Curios slots for wearables
	event.add("curios:face", "tfg:snorkel")
	event.add("curios:clothes_socks", "tfg:flippers")
	event.add("curios:clothes_socks", "tfg:snowshoes")

	forEachTFGRopeLadderVariant(ropeLadder => {
		event.add('tfg:rope_ladders', ropeLadder)
	})

	// Disable auto generation for Vintage Recipes

	event.add('tfg:no_vintage_gen', 'tfg:basalt_fiber_plate')
	
	//Circuit Stuff
	event.add('tfg:components/uv_leds', 'tfg:uv_led')
	event.add('tfg:components/uv_leds', 'tfg:smd_uv_led')

	//Bronze Crates & Drums
	event.add('tfg:any_bronze_crate', 'gtceu:bronze_crate')
	event.add('tfg:any_bronze_crate', 'gtceu:black_bronze_crate')
	event.add('tfg:any_bronze_crate', 'gtceu:bismuth_bronze_crate')
	event.add('tfg:any_bronze_drum', 'gtceu:bronze_drum')
	event.add('tfg:any_bronze_drum', 'gtceu:black_bronze_drum')
	event.add('tfg:any_bronze_drum', 'gtceu:bismuth_bronze_drum')

	//Explosive Tag for the Gas Well
	event.add('tfg:explosives', 'gtceu:powderbarrel', 'minecraft:tnt', 'gtceu:industrial_tnt', 'gtceu:dynamite')

	// Tools
	event.add('tfg:empty_dna_syringes', 'tfg:empty_dna_syringe')
	event.add('tfg:empty_dna_syringes', 'tfg:clean_dna_syringe')

	event.add('tfc:sewing_needles', 'tfg:stainless_steel_needle')

	event.add('tfg:bullet_casings', [
		'tfg:small_bullet_casing',
		'tfg:shell_bullet_casing',
		'tfg:large_bullet_casing'
	])

	// Universal Circuits
	global.UNIVERSAL_CIRCUIT_TIERS.forEach(tier => {
		event.add(`gtceu:circuits/${tier}`, `tfg:${tier}_universal_circuit`);
	})

	// Use either cast or wrought iron
	event.add('tfg:any_iron_double_ingot', '#forge:double_ingots/iron')
	event.add('tfg:any_iron_double_ingot', '#forge:double_ingots/wrought_iron')

	// Allow any bronze type
	event.add('tfg:any_bronze_frame', '#forge:frames/bronze')
	event.add('tfg:any_bronze_frame', '#forge:frames/bismuth_bronze')
	event.add('tfg:any_bronze_frame', '#forge:frames/black_bronze')

	event.add('forge:rods/any_bronze', '#forge:rods/bronze')
	event.add('forge:rods/any_bronze', '#forge:rods/bismuth_bronze')
	event.add('forge:rods/any_bronze', '#forge:rods/black_bronze')

	event.add('forge:screws/any_bronze', '#forge:screws/bronze')
	event.add('forge:screws/any_bronze', '#forge:screws/bismuth_bronze')
	event.add('forge:screws/any_bronze', '#forge:screws/black_bronze')

	event.add('tfg:any_bronze_rotor', '#forge:rotors/bronze')
	event.add('tfg:any_bronze_rotor', '#forge:rotors/bismuth_bronze')
	event.add('tfg:any_bronze_rotor', '#forge:rotors/black_bronze')

	event.add('tfg:any_bronze_ring', '#forge:rings/bronze')
	event.add('tfg:any_bronze_ring', '#forge:rings/bismuth_bronze')
	event.add('tfg:any_bronze_ring', '#forge:rings/black_bronze')

	event.add('tfg:any_bronze_foil', '#forge:foils/bronze')
	event.add('tfg:any_bronze_foil', '#forge:foils/bismuth_bronze')
	event.add('tfg:any_bronze_foil', '#forge:foils/black_bronze')

	// Steam Bloomery
    event.add("tfg:bloomery_basic_fuels", "minecraft:charcoal");
    event.add("tfg:bloomery_basic_fuels", "tfc:ore/bituminous_coal");
    event.add("tfg:bloomery_basic_fuels", "tfc:ore/lignite");
		
	// Holder materials
	event.remove('forge:dusts', 'tfg:nitrocellulose')
	event.remove('forge:dusts/nitrocellulose', 'tfg:nitrocellulose')

	event.remove('forge:dusts', 'tfg:cellulose_matrix')
	event.remove('forge:dusts/cellulose_matrix', 'tfg:cellulose_matrix')

	event.remove('tfc:pileable_ingots', 'tfg:polycaprolactam_fabric')
	event.remove('forge:ingots', 'tfg:polycaprolactam_fabric')
	event.remove('forge:ingots/tfg_polycaprolactam', 'tfg:polycaprolactam_fabric')

	event.remove('forge:nuggets', 'tfg:polycaprolactam_string')
	event.remove('forge:nuggets/tfg_polycaprolactam', 'tfg:polycaprolactam_string')
	
	// Tags for the precision fabricator renderer
	event.add('tfg:precision_fabricator_dipped_items', 'tfg:silicon_seed_crystal')
	event.add('tfg:precision_fabricator_dipped_items', 'tfg:worked_optical_borosilicate_blank')
	event.add('tfg:precision_fabricator_dipped_items', 'tfg:mo_50_re_ingot')
	event.add('tfg:precision_fabricator_holder_rods', '#forge:rods/amethyst')
	event.add('tfg:precision_fabricator_holder_rods', '#forge:rods/opal')
	event.add('tfg:precision_fabricator_holder_rods', '#forge:rods/diamond')
	event.add('tfg:precision_fabricator_holder_rods', '#forge:rods/sapphire')
	event.add('tfg:precision_fabricator_holder_rods', '#forge:rods/green_sapphire')
	event.add('tfg:precision_fabricator_holder_rods', '#forge:rods/ruby')
	event.add('tfg:precision_fabricator_holder_rods', '#forge:rods/red_garnet')
	event.add('tfg:precision_fabricator_holder_rods', '#forge:rods/yellow_garnet')
	event.add('tfg:precision_fabricator_holder_rods', '#forge:rods/lapis')
	event.add('tfg:precision_fabricator_holder_rods', '#forge:rods/sodalite')
	event.add('tfg:precision_fabricator_holder_rods', '#forge:rods/lazurite')
	event.add('tfg:precision_fabricator_holder_rods', '#forge:rods/blue_topaz')
	event.add('tfg:precision_fabricator_holder_rods', '#forge:rods/topaz')
	event.add('tfg:precision_fabricator_holder_rods', '#forge:rods/emerald')
	event.add('tfg:precision_fabricator_holder_rods', '#forge:rods/olivine')
	// Tag for new lenses

	event.add('forge:lenses/orange', 'gtceu:spessartine_lens')
	event.remove('forge:lenses/orange', 'gtceu:orange_glass_lens')
	event.add('forge:lenses/cyan', 'gtceu:apatite_lens')
	event.remove('forge:lenses/cyan', 'gtceu:cyan_glass_lens')

	const LENS_TAGS = [
    ['emerald',      'green',      'gtceu:emerald_lens',      'gtceu:green_glass_lens'],
    ['sapphire',     'blue',       'gtceu:sapphire_lens',     'gtceu:blue_glass_lens'],
    ['ruby',         'red',        'gtceu:ruby_lens',         'gtceu:red_glass_lens'],
    ['diamond',      'light_blue', 'gtceu:diamond_lens',      'gtceu:light_blue_glass_lens'],
    ['apatite',      'cyan',       'gtceu:apatite_lens',      'gtceu:cyan_glass_lens'],
    ['spessartine',  'orange',     'gtceu:spessartine_lens',  'gtceu:orange_glass_lens'],
    ['yellow_garnet','yellow',     'gtceu:yellow_garnet_lens','gtceu:yellow_glass_lens'],
    ['olivine',      'lime',       'gtceu:olivine_lens',      'gtceu:lime_glass_lens'],
    ['amethyst',     'purple',     'gtceu:amethyst_lens',     'gtceu:purple_glass_lens'],
    ['grossular',    'brown',      'gtceu:grossular_lens',    'gtceu:brown_glass_lens'],
    ['armalcolite',  'gray',       'gtceu:armalcolite_lens',  'gtceu:gray_glass_lens'],
    ['coal',         'black',      'gtceu:coal_lens',         'gtceu:black_glass_lens'],
	];

	LENS_TAGS.forEach(([material, colour, gemLens, glassLens]) => {
		event.add(`forge:lenses/${colour}`, gemLens);
		event.remove(`forge:lenses/${colour}`, glassLens);
		event.removeAllTagsFrom(glassLens);
		event.add("c:hidden_from_recipe_viewers", glassLens);
	});
	
	event.add('tfg:track_rods', '#forge:rods/long/wrought_iron')
	event.add('tfg:track_rods', '#forge:rods/steel')

	event.add('forge:torches', 'tfc:torch')
	
	global.TFC_WOOD_TYPES.forEach(wood => {
		event.add('c:hidden_from_recipe_viewers', `railways:track_incomplete_tfc_${wood}`)
		event.add('c:hidden_from_recipe_viewers', `railways:track_incomplete_tfc_${wood}_narrow`)
		event.add('c:hidden_from_recipe_viewers', `railways:track_incomplete_tfc_${wood}_wide`)	
	})
	
	const OTHER_TRACKS = [
		"blackstone", "tieless", "acacia",
		"birch",      "cherry",  "jungle",
		"spruce",     "crimson",  "warped",
		"bamboo",     "stripped_bamboo", "create_andesite"
	]
	
	OTHER_TRACKS.forEach(rail => {
		event.add('c:hidden_from_recipe_viewers', `railways:track_incomplete_${rail}`)
		event.add('c:hidden_from_recipe_viewers', `railways:track_incomplete_${rail}_narrow`)
		event.add('c:hidden_from_recipe_viewers', `railways:track_incomplete_${rail}_wide`)
	})
	
	event.add('c:hidden_from_recipe_viewers', `railways:track_incomplete_monorail`)
	
	// tag locometal blocks (minus (trap)doors) for emi++ grouping

	const LOCOMETAL_TYPES = [
		"riveted_locometal", "slashed_locometal", "locometal_vent", "flat_riveted_locometal",
		"flat_slashed_locometal", "plated_locometal", "locometal_pillar", "locometal_smokebox",
		"brass_wrapped_locometal", "copper_wrapped_locometal", "iron_wrapped_locometal", 
		"wrapped_locometal_smokebox", "copper_wrapped_locometal_smokebox",
		"hazard_stripes_diagonal_on_black", "hazard_stripes_chevron_on_black", 
		"hazard_stripes_diagonal_on_white", "hazard_stripes_chevron_on_white",
		"iron_wrapped_locometal_smokebox", "locometal_boiler", "brass_wrapped_locometal_boiler",
		"copper_wrapped_locometal_boiler", "iron_wrapped_locometal_boiler", 
		"locometal_flywheel", "locometal_end_ladder", "locometal_rung_ladder",
		"round_pane_locometal_window", "single_pane_locometal_window",
		"two_pane_locometal_window", "four_pane_locometal_window",
	]
	
	LOCOMETAL_TYPES.forEach(type => {
		event.add('tfg:locometal_blocks', `railways:${type}`)
		global.LOCOMETAL_COLORS.forEach(colorObj => { 
    		colorObj.colors.forEach(subColor => {
            	event.add('tfg:locometal_blocks', `railways:${subColor}_${type}`)
        	})
    	})
	})

	//tag smokestacks for emi++ grouping
	const SMOKESTACK_TYPES = [
		"long", "coalburner", "oilburner", "streamlined", "woodburner",
	]

	const SMOKESTACK_MATERIALS = [ 
	"brass_cap_steel", "copper_cap_steel", "iron_cap_steel", "brass", "iron_cap_copper",
	"copper_cap_brass", "iron_cap_brass", "copper", "brass_cap_copper",
	]

	SMOKESTACK_TYPES.forEach(type => {
		event.add('tfg:smokestacks', `railways:smokestack_${type}`)
		SMOKESTACK_MATERIALS.forEach(mat => {
			event.add('tfg:smokestacks', `railways:smokestack_${type}_${mat}`)
		})
	})
	
	event.add('tfg:smokestacks', 'railways:smokestack_caboosestyle')

	// links and headstocks

	const TRAIN_LINKS_AND_HEADSTOCKS = [
		"link_and_pin", "link_and_pin_linkless", "knuckle_coupler", "split_knuckle_coupler", "screwlink_coupler",
	]

	TRAIN_LINKS_AND_HEADSTOCKS.forEach(type => {
		event.add('tfg:train_connectors', `railways:${type}`)
		event.add('tfg:train_connectors', `railways:wooden_headstock_${type}`)
		event.add('tfg:train_connectors', `railways:copycat_headstock_${type}`)
	})
	
	event.add('tfg:train_connectors', 'railways:small_buffer')
	event.add('tfg:train_connectors', 'railways:wooden_headstock_buffer')
	event.add('tfg:train_connectors', 'railways:copycat_headstock_buffer')
	event.add('tfg:train_connectors', 'railways:big_buffer')
	event.add('tfg:train_connectors', 'railways:wooden_headstock')
	event.add('tfg:train_connectors', 'railways:copycat_headstock')

	//wet concrete
	event.add('tfg:wet_concrete_roads', 'rnr:wet_concrete_road')
    event.add('tfg:wet_concrete_roads', 'rnr:wet_concrete_road_control_joint')
    event.add('tfg:wet_concrete_roads', 'rnr:wet_concrete_road_panel')
    event.add('tfg:wet_concrete_roads', 'rnr:wet_concrete_road_sett')
    event.add('tfg:wet_concrete_roads', 'rnr:wet_concrete_road_flagstones')

	const ASPHALT_TARS = [
		'tfg:oil_tar',
		'tfg:raw_oil_tar',
		'tfg:light_oil_tar',
		'tfg:heavy_oil_tar',
	]

	ASPHALT_TARS.forEach(id => {
		event.add('tfg:asphalt_tars', id)
	})

	event.add('tfc:usable_on_tool_rack', '#tfg:asphalt_road_stencils')
	event.add('tfg:cloth_blocks', 'minecraft:white_wool')
	event.add('minecraft:brick', 'tfg:stone_brick')

	event.add('tfg:drinking_vessels', 'tfg:electric_flask')
	event.add('tfc:usable_on_tool_rack', 'tfg:electric_flask')
}

//#region Blocks
const registerTFGBlockTags = (event) => {

	registerTFGPrimitiveBlockTags(event)
	registerTFGFoodBlockTags(event)
	registerTFGStoneBlockTags(event)
	registerTFGGeneralWorldgenBlockTags(event)
	registerTFGOverworldBlockTags(event)
	registerTFGBeneathBlockTags(event)
	registerTFGMoonBlockTags(event)
	registerTFGMarsBlockTags(event)
	registerTFGVenusBlockTags(event)
	registerTFGAquaponicsBlockTags(event)
	registerTFGMaterialBlockTags(event)
	registerTFGEnvironmentBlockTags(event)

	event.add('gtceu:mineable/pickaxe_or_wrench', 'tfg:superconductor_coil_large')
	event.add('gtceu:mineable/pickaxe_or_wrench', 'tfg:superconductor_coil_small')
	event.add('gtceu:mineable/pickaxe_or_wrench', 'tfg:electromagnetic_accelerator')
	event.add('gtceu:mineable/pickaxe_or_wrench', 'tfg:reflector')
	event.add('gtceu:mineable/pickaxe_or_wrench', 'tfg:machine_casing_aluminium_plated_steel')
	event.add('gtceu:mineable/pickaxe_or_wrench', 'tfg:machine_casing_power_casing')

	forEachTFGRopeLadderVariant(ropeLadder => {
		event.add('tfg:rope_ladders', ropeLadder)
		event.add('create:copycat_deny', ropeLadder)
		event.add('minecraft:fall_damage_resetting', ropeLadder)
		event.add('minecraft:climbable', ropeLadder)
	})

	event.add('minecraft:mineable/pickaxe', 'tfg:mars_ice')
	event.add('minecraft:ice', 'tfg:mars_ice')
	event.add('minecraft:mineable/pickaxe', 'tfg:dry_ice')

	event.add('tfg:functional_asphalt_roads', 'tfg:asphalt_road')
	event.add('tfg:functional_asphalt_road_stairs', 'tfg:asphalt_road_stairs')
	event.add('tfg:functional_asphalt_road_slabs', 'tfg:asphalt_road_slab')

	const LOCO_GLASSES = [
		'round_pane_locometal_window',
		'single_pane_locometal_window',
		'two_pane_locometal_window',
		'four_pane_locometal_window'
	]
	
	LOCO_GLASSES.forEach(type => {
		event.add('create:wrench_pickup', `railways:${type}`)
		event.remove('minecraft:mineable/pickaxe', `railways:${type}`)
		event.remove('cucumber:mineable/paxel', `railways:${type}`)
		global.LOCOMETAL_COLORS.forEach(colorObj => { 
    		colorObj.colors.forEach(subColor => {
            	event.add('create:wrench_pickup', `railways:${subColor}_${type}`)
				event.remove('minecraft:mineable/pickaxe', `railways:${subColor}_${type}`)
				event.remove('cucumber:mineable/paxel', `railways:${subColor}_${type}`)
        	})
    	})
	})
}
//#endregion

//#region Fluids
const registerTFGFluidTags = (event) => {

	registerTFGAquaponicsFluidTags(event)
	registerTFGPrimitiveFluidTags(event)

	event.add('tfg:clean_water', 'minecraft:water')
	event.add('tfg:clean_water', 'tfc:river_water')
	event.add('tfg:clean_water', 'tfc:spring_water')

	event.add('tfg:water_boiler', 'minecraft:water')
	event.add('tfg:water_boiler_t2', 'gtceu:distilled_water')

	event.add('tfc:any_water', 'tfg:semiheavy_ammoniacal_water')
	event.add('tfc:hydrating', 'tfg:semiheavy_ammoniacal_water')
	event.add('tfc:drinkables', 'tfg:semiheavy_ammoniacal_water')
	event.add('tfc:any_drinkables', 'tfg:semiheavy_ammoniacal_water')
	event.add('tfc:ingredients', 'tfg:semiheavy_ammoniacal_water')
	event.add('minecraft:water', 'tfg:semiheavy_ammoniacal_water')
	
	event.add('tfc:any_water', 'tfg:muddy_water')
	event.add('tfc:hydrating', 'tfg:muddy_water')
	event.add('tfc:drinkables', 'tfg:muddy_water')
	event.add('tfc:any_drinkables', 'tfg:muddy_water')
	event.add('minecraft:water', 'tfg:muddy_water')

	event.add('tfc:any_water', 'tfg:semiheavy_water')
	event.add('tfc:hydrating', 'tfg:semiheavy_water')
	event.add('tfc:drinkables', 'tfg:semiheavy_water')
	event.add('tfc:any_drinkables', 'tfg:semiheavy_water')
	event.add('tfc:ingredients', 'tfg:semiheavy_water')
	event.add('minecraft:water', 'tfg:semiheavy_water')

	event.add('tfc:drinkables', 'tfg:proto_growth_medium')
	event.add('tfc:any_drinkables', 'tfg:proto_growth_medium')

	event.add('tfc:drinkables', 'tfg:brown_gravy')
	event.add('tfc:any_drinkables', 'tfg:brown_gravy')

	event.add('minecraft:water', 'tfg:rich_stock')
	event.add('tfc:drinkables', 'tfg:rich_stock')
	event.add('tfc:any_drinkables', 'tfg:rich_stock')

	event.add('minecraft:water', 'tfg:light_stock')
	event.add('tfc:drinkables', 'tfg:light_stock')
	event.add('tfc:any_drinkables', 'tfg:light_stock')

	event.add('tfc:drinkables', 'gtceu:ethanol')
	event.add('tfc:any_drinkables', 'gtceu:ethanol')
	event.add('tfc:drinkables', 'gtceu:methanol')
	event.add('tfc:any_drinkables', 'gtceu:methanol')
	event.add('tfc:drinkables', 'gtceu:concrete')
	event.add('tfc:any_drinkables', 'gtceu:concrete')
	event.add('tfc:drinkables', 'rnr:concrete')
	event.add('tfc:any_drinkables', 'gtceu:concrete')

	global.ALCOHOLS.forEach(alcohol => {

		if (alcohol.id) {
			event.add('tfg:alcohols', alcohol.id);
			event.add('tfg:base_alcohols', alcohol.id);
			event.add(`tfg:alcohols/${alcohol.name}`, alcohol.id);
			if (alcohol.genBase) {
				event.add('tfc:drinkables', alcohol.id);
			}
		}

		if (alcohol.agedId) { 
			event.add('tfg:alcohols', alcohol.agedId);
			event.add(`tfg:alcohols/${alcohol.name}`, alcohol.agedId);
			event.add('tfg:proofed_alcohols', alcohol.agedId);
			if (alcohol.genAged) {
				event.add('tfc:drinkables', alcohol.agedId);
				event.add('tfcagedalcohol:aged_alcohols', alcohol.agedId);
			}
		}

		if (alcohol.vintageId) {
			event.add('tfg:alcohols', alcohol.vintageId);
			event.add(`tfg:alcohols/${alcohol.name}`, alcohol.vintageId);
			event.add('tfg:proofed_alcohols', alcohol.vintageId);
			 if (alcohol.genVintage) {
				event.add('tfc:drinkables', alcohol.vintageId);
				event.add('tfg:vintage_alcohols', alcohol.vintageId);
			 }
		}

		event.add('tfc:drinkables', 'tfg:jellie_milk');
		event.add('tfc:milks', 'tfg:jellie_milk')
	});
	
	event.add('tfc:drinkables', 'gtceu:ice')
	event.add('tfc:any_drinkables', 'gtceu:ice')

	event.add('tfg:oils', 'gtceu:oil')
	event.add('tfg:oils', 'gtceu:oil_light')
	event.add('tfg:oils', 'gtceu:oil_medium')
	event.add('tfg:oils', 'gtceu:oil_heavy')

	event.add('tfg:cooling_drinks', 'gtceu:ice')
	event.add('tfg:warming_drinks', 'tfc:spring_water')

	global.BREATHABLE_COMPRESSED_AIRS.forEach(x => {
		event.add('tfg:breathable_compressed_air', x)
	})

	// Platline tags
	event.add('tfg:sulfuric_metal_solution', 'gtceu:sulfuric_copper_solution')
	event.add('tfg:sulfuric_metal_solution', 'gtceu:sulfuric_nickel_solution')

	// GT fluid input recipe modification bug workaround
	// GT adds these tags by itself already but not in time for our recipe modification to apply properly.
	event.add('forge:polyethylene',      'gtceu:polyethylene')
	event.add('forge:sodium_persulfate', 'gtceu:sodium_persulfate')
	event.add('forge:iron_iii_chloride', 'gtceu:iron_iii_chloride')
	event.add('forge:tin',               'gtceu:tin')
	event.add('forge:soldering_alloy',   'gtceu:soldering_alloy')

	// Fluid tag to run the Ore Proc Multiblock

	event.add('tfg:ore_proc_gas', 'gtceu:natural_gas')

	// Garnet Slurry

	event.add('tfg:dirty_garnet_slurry', 'tfg:dirty_yellow_garnet_slurry')
	event.add('tfg:dirty_garnet_slurry', 'tfg:dirty_red_garnet_slurry')

	event.add('tfg:filtered_garnet_slurry', 'tfg:filtered_yellow_garnet_slurry')
	event.add('tfg:filtered_garnet_slurry', 'tfg:filtered_red_garnet_slurry')

	event.add('tfg:clean_garnet_slurry', 'tfg:clean_yellow_garnet_slurry')
	event.add('tfg:clean_garnet_slurry', 'tfg:clean_red_garnet_slurry')
}
//#endregion


const registerTFGBiomeTags = (event) => {
	registerTFGOverworldBiomeTags(event)
	registerTFGBeneathBiomeTags(event)
	registerTFGMoonBiomeTags(event)
	registerTFGMarsBiomeTags(event)
	registerTFGVenusBiomeTags(event)
}

function registerTFGConfiguredFeatures(event) {
	registerTFGForestConfiguredFeatures(event)
}

const registerTFGPlacedFeatures = (event) => {
	registerTFGOreVeinFeatures(event);

	registerTFGOverworldPlacedFeatures(event);
	registerTFGBeneathPlacedFeatures(event);
	registerTFGMoonPlacedFeatures(event);
	registerTFGMarsPlacedFeatures(event);
	registerTFGVenusPlacedFeatures(event);
	registerTFGEuropaPlacedFeatures(event);
}

const registerTFGEntityTypeTags = (event) => {

	registerTFGOverworldEntityTypeTags(event)
	registerTFGBeneathEntityTypeTags(event)
	registerTFGMoonEntityTypeTags(event)
	registerTFGMarsEntityTypeTags(event)
	registerTFGVenusEntityTypeTags(event)
	registerTFGEuropaEntityTypeTags(event)
	registerTFGPrimitiveEntityTags(event)

	event.add('tfg:ignores_gravity', 'firmalife:bee')
	event.add('ad_astra:can_survive_in_space', 'railways:conductor')
	event.add('ad_astra:can_survive_in_space', 'endermanoverhaul:pet_enderman')
	event.add('ad_astra:can_survive_in_space', 'endermanoverhaul:axolotl_pet_enderman')
	event.add('ad_astra:can_survive_in_space', 'endermanoverhaul:hammerhead_pet_enderman')
}