// priority: 0
"use strict";

function registerGregpacksItemTags(event) {

	// TODO WHEN UPDATED 
	if (!Platform.isLoaded("gregpacks"))
		return;

	const toolbeltAllowed = [
		'#forge:shields',
		'minecraft:bucket',
		'#forge:tools/igniter',
		'minecraft:lead',
		'minecraft:spyglass',
		'measurements:tape_measure',
		'constructionwand:stone_wand',
		'constructionwand:iron_wand',
		'constructionwand:diamond_wand',
		'constructionwand:infinity_wand',
		'chalk:chalk_box',
		'species:crankbow',
		'exposure:camera',
		'alekiships:oar',
		'grapplemod:grapplinghook',
		'xercapaint:item_palette',
		'#tfg:tools/spindles',
		'#forge:tools/fishing_nets',
		'tacz:ammo_box',
		'applied_ammo_box:ammo_box',
		'tacz:modern_kinetic_gun',
		'mts:automotives.ratchet',
		'mts:mts.key',
		'mts:mts.paintgun',
		'mts:mts.partscanner',
		'#forge:tools/screwdrivers',
		'#forge:tools/scythes',
		'#forge:tools/saws',
		'#forge:tools/wrenches',
		'#forge:tools/spades',
		'#forge:tools/knives',
		'#forge:tools/plungers',
		'#forge:tools/wire_cutters',
		'#forge:tools/hammers',
		'#forge:tools/mortars',
		'#forge:tools/mallets',
		'#forge:tools/files',
		'#forge:tools/mining_hammers',
		'#forge:tools/butchery_knives',
		'#forge:tools/crowbars',
		'#tfc:javelins',
		'ae2:wireless_terminal',
		'ae2:wireless_crafting_terminal',
		'ae2:network_tool',
		'#ae2:knife',
		'#tfc:propicks',
		'#tfc:chisels',
		'#tfc:maces',
		'#forge:fishing_rods',
		'#tfc:shears',
		'tfc:jacks',
		'tfc:metal/bucket/blue_steel',
		'tfc:metal/bucket/red_steel',
		'tfc:wooden_bucket',
		'#tfc:all_blowpipes',
		'tfc:gem_saw',
		'tfc:paddle',
		'#tfg:drinking_vessels',
		'tfg:trowel',
		'tfccanes:walking_cane',
		'tfccanes:refined_walking_cane',
		'firmaciv:sextant',
		'firmaciv:nav_clock',
		'firmaciv:barometer',
		'firmaciv:kayak_paddle',
		'firmaciv:canoe_paddle',
		'firmaciv:firmaciv_compass',
		'#tfcscraping:scraping_knives',
		'species:harpoon',
		'tfclunchbox:lunchbox',
		'tfclunchbox:cooling_lunchbox',
		'tfclunchbox:electric_lunchbox',
		'#rnr:mattocks',
		'mcw_tfc_aio:pliers',
		'mcw_tfc_aio:roofing_hammer',
		'buildinggadgets2:gadget_building',
		'buildinggadgets2:gadget_exchanging',
		'buildinggadgets2:gadget_copy_paste',
		'buildinggadgets2:gadget_cut_paste',
		'buildinggadgets2:gadget_destruction',
		'firmalife:watering_can',
		'create:wrench',
		'framedblocks:framed_hammer',
		'framedblocks:framed_wrench',
		'framedblocks:framed_key',
		'framedblocks:framed_screwdriver',
		'#tfchotornot:insulating',
		'gtceu:terminal',
		'ae2wtlib:wireless_pattern_encoding_terminal',
		'ae2wtlib:wireless_pattern_access_terminal',
		'ae2wtlib:wireless_filter_terminal',
		'ae2wtlib:wireless_universal_terminal',
		'tfg:wireless_order_terminal',
		'expatternprovider:wireless_ex_pat',
		'expatternprovider:wireless_ex_ct',
		'gtceuterminal:multi_structure_manager',
		'gtceuterminal:schematic_interface',
		'gtceuterminal:dismantler',
		'gtceuterminal:energy_analyzer',
		'railways:remote_lens',
		'railways:conductor_whistle',
		'computercraft:pocket_computer_normal',
		'computercraft:pocket_computer_advanced',
		'gtceu:solvent_spray_can',
		'tfg:chameleon_spray_can',
		'beneath:juicer',
		'gtceu:nano_saber',
		'gtceu:prospector.lv',
		'gtceu:prospector.hv',
		'gtceu:prospector.luv',
		'gtceu:machine_memory_card',
		'betterp2p:advanced_memory_card',
		'matter_manipulator:prototype_matter_manipulator',
		'matter_manipulator:matter_manipulator_mki',
		'matter_manipulator:matter_manipulator_mkii',
		'matter_manipulator:matter_manipulator_mkiii',
		'ae2netanalyser:network_analyser',
		'tfg:harvest_basket',
		'tfg:aluminium_harvest_basket'
	];

	toolbeltAllowed.forEach(tag => {
		event.add('gregpacks:toolbelt_allowed', tag)
	});

	global.MINECRAFT_DYE_NAMES.forEach(color => {
		event.add('gregpacks:toolbelt_allowed', `gtceu:${color}_dye_spray_can`)
	});

	event.add('gregpacks:backpack_not_allowed', '#mts:all_vehicles')
	event.add('gregpacks:backpack_not_allowed', '#immersive_aircraft:aircraft')
	event.add('gregpacks:backpack_not_allowed', 'ad_astra:tier_1_rocket')
	event.add('gregpacks:backpack_not_allowed', 'ad_astra:tier_2_rocket')
	event.add('gregpacks:backpack_not_allowed', 'tfg:tier_1_double_rocket')
	event.add('gregpacks:backpack_not_allowed', 'tfg:tier_2_double_rocket')
	event.add('gregpacks:backpack_not_allowed', 'ad_astra:tier_1_rover')

	// Temporary for backpack converting
	event.add('tfg:backpack_converting', '#forge:rods/wooden')
	event.add('tfg:backpack_converting', '#tfc:any_knapping')
}