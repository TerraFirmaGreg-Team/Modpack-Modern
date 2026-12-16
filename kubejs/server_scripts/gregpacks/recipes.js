// priority: 0
"use strict";

/**
 * @param {Internal.RecipesEventJS} event 
 */
function registerGregpacksRecipes(event) {

	// TODO WHEN UPDATED 
	if (!Platform.isLoaded("gregpacks"))
		return;

	event.remove({ mod: 'gregpacks' })

	// Backpacks

	event.shaped('gregpacks:primitive_omnipack', [
		'BAB',
		'DED',
		'DCD'
	], {
		A: 'minecraft:name_tag',
		B: 'sns:reinforced_fabric',
		C: '#forge:cloth',
		D: 'sns:bound_leather_strip',
		E: 'sns:pack_frame'
	}).id('tfg:shaped/primitive_omnipack')

	event.shaped('gregpacks:basic_omnipack', [
		'AEA',
		'BFB',
		'CAD'
	], {
		A: '#forge:plates/red_steel',
		B: '#gtceu:batteries/lv',
		C: 'gtceu:steel_drum',
		D: 'gtceu:steel_crate',
		E: '#gtceu:circuits/ulv',
		F: 'gregpacks:primitive_omnipack'
	})
	.modifyResult((grid, result) => {
		let orig = grid.find(Item.of('gregpacks:primitive_omnipack'));
		if (orig.nbt != null) {
			result = result.withNBT(orig.nbt);
		}
		return result;
	})
	.id('tfg:shaped/basic_omnipack')
	TFGHelpers.clearMaterialInfo('gregpacks:basic_omnipack')

	event.shaped('gregpacks:advanced_omnipack', [
		'AEA',
		'BFB',
		'CAD'
	], {
		A: '#forge:plates/stainless_steel',
		B: '#gtceu:batteries/hv',
		C: 'gtceu:stainless_steel_drum',
		D: 'gtceu:stainless_steel_crate',
		E: '#gtceu:circuits/hv',
		F: 'gregpacks:basic_omnipack'
	})
	.modifyResult((grid, result) => {
		let orig = grid.find(Item.of('gregpacks:basic_omnipack'));
		if (orig.nbt != null) {
			result = result.withNBT(orig.nbt);
		}
		return result;
	})
	.id('tfg:shaped/advanced_omnipack')
	TFGHelpers.clearMaterialInfo('gregpacks:advanced_omnipack')

	event.shaped('gregpacks:elite_omnipack', [
		'AEA',
		'BFB',
		'CAD'
	], {
		A: '#forge:plates/tungsten_steel',
		B: 'gtceu:iv_vanadium_battery',
		C: 'gtceu:tungsten_steel_drum',
		D: 'gtceu:tungsten_steel_crate',
		E: '#gtceu:circuits/iv',
		F: 'gregpacks:advanced_omnipack'
	})
	.modifyResult((grid, result) => {
		let orig = grid.find(Item.of('gregpacks:advanced_omnipack'));
		if (orig.nbt != null) {
			result = result.withNBT(orig.nbt);
		}
		return result;
	})
	.id('tfg:shaped/elite_omnipack')
	TFGHelpers.clearMaterialInfo('gregpacks:elite_omnipack')

	// Module bases

	event.shaped('gregpacks:lv_module_base', [
        'ACA',
        'CDC',
        'AEA'
    ], {
        A: '#forge:cloth',
        C: '#forge:string',
        D: '#forge:plates/steel',
		E: 'sns:buckle'
    }).id('tfg:shaped/gregpacks_lv_module_base_cloth')

	event.shaped('gregpacks:lv_module_base', [
        'ACA',
        'CDC',
        'AEA'
    ], {
        A: 'sns:leather_strip',
        C: '#forge:string',
        D: '#forge:plates/steel',
		E: 'sns:buckle'
    }).id('tfg:shaped/gregpacks_lv_module_base_leather')

    event.shaped('gregpacks:lv_module_base', [
        'ACA',
        'CDC',
        'AEA'
    ], {
        A: '#forge:foils/bakelite',
        C: '#forge:string',
        D: '#forge:plates/steel',
		E: 'sns:buckle'
    }).id('tfg:shaped/gregpacks_lv_module_base_bakelite')

    event.shaped('gregpacks:lv_module_base', [
        'ACA',
        'CDC',
        'AEA'
    ], {
        A: '#forge:foils/polyethylene',
        C: '#forge:string',
        D: '#forge:plates/steel',
		E: 'sns:buckle'
    }).id('tfg:shaped/gregpacks_lv_module_base_pe')
	TFGHelpers.registerMaterialInfo('gregpacks:lv_module_base', [GTMaterials.Steel, 1])

	event.shaped('gregpacks:mv_module_base', [
		'ACA',
		'CBC',
		'ADA'
	], {
		A: '#forge:plates/aluminium',
		B: '#gtceu:circuits/mv',
		C: '#forge:string',
		D: 'sns:buckle'
	}).id('tfg:shaped/gregpacks_mv_module_base')

	event.shaped('gregpacks:hv_module_base', [
		'ACA',
		'CBC',
		'ADA'
	], {
		A: '#forge:plates/stainless_steel',
		B: '#gtceu:circuits/hv',
		C: '#forge:string',
		D: 'sns:buckle'
	}).id('tfg:shaped/gregpacks_hv_module_base')

	event.shaped('gregpacks:ev_module_base', [
		'ACA',
		'CBC',
		'ADA'
	], {
		A: '#forge:plates/titanium',
		B: '#gtceu:circuits/ev',
		C: '#forge:string',
		D: 'sns:buckle'
	}).id('tfg:shaped/gregpacks_ev_module_base')

	event.shaped('gregpacks:iv_module_base', [
		'ACA',
		'CBC',
		'ADA'
	], {
		A: '#forge:plates/tungsten_steel',
		B: '#gtceu:circuits/iv',
		C: '#forge:string',
		D: 'sns:buckle'
	}).id('tfg:shaped/gregpacks_iv_module_base')

	event.shaped('gregpacks:luv_module_base', [
		'ACA',
		'CBC',
		'ADA'
	], {
		A: '#forge:plates/rhodium_plated_palladium',
		B: '#gtceu:circuits/luv',
		C: '#forge:string',
		D: 'sns:buckle'
	}).id('tfg:shaped/gregpacks_luv_module_base')

	// item capacity module
	event.shaped('gregpacks:item_module_1', [
		'ABA',
		'CDC',
		'ABA'
	], {
		A: 'gtceu:copper_single_cable',
		B: 'gtceu:mv_super_chest',
		C: 'gtceu:mv_conveyor_module',
		D: 'gregpacks:mv_module_base'
	}).id('tfg:shaped/gregpacks_item_module_1')
	TFGHelpers.registerMaterialInfo('gregpacks:item_module_1', [GTMaterials.Copper, 7, GTMaterials.Rubber, 26, GTMaterials.Aluminium, 32, GTMaterials.Cupronickel, 16, GTMaterials.Steel, 2])

	event.shaped('gregpacks:item_module_2', [
		'ABA',
		'CDC',
		'ABA'
	], {
		A: 'gtceu:aluminium_single_cable',
		B: 'gtceu:ev_super_chest',
		C: 'gtceu:ev_conveyor_module',
		D: 'gregpacks:ev_module_base'
	}).id('tfg:shaped/gregpacks_item_module_2')
	TFGHelpers.registerMaterialInfo('gregpacks:item_module_2', [GTMaterials.Aluminium, 9, GTMaterials.Rubber, 26, GTMaterials.Titanium, 30, GTMaterials.Steel, 16, GTMaterials.Neodymium, 2, GTMaterials.MagnesiumDiboride, 16])

	event.shaped('gregpacks:item_module_3', [
		'ABA',
		'CDC',
		'ABA'
	], {
		A: 'gtceu:niobium_titanium_single_cable',
		B: 'gtceu:luv_quantum_chest',
		C: 'gtceu:luv_conveyor_module',
		D: 'gregpacks:luv_module_base'
	}).id('tfg:shaped/gregpacks_item_module_3')
	TFGHelpers.clearMaterialInfo('gregpacks:item_module_3')

	// fluid module	
	event.shaped('gregpacks:fluid_module_1', [
		'ABA',
		'CDC',
		'ABA'
	], {
		A: 'gtceu:copper_single_cable',
		B: 'gtceu:steel_drum',
		C: 'gtceu:mv_electric_pump',
		D: 'gregpacks:mv_module_base'
	}).id('tfg:shaped/gregpacks_fluid_module_1')
	TFGHelpers.registerMaterialInfo('gregpacks:fluid_module_1', [GTMaterials.Aluminium, 6, GTMaterials.Copper, 5, GTMaterials.Rubber, 11, GTMaterials.Cupronickel, 8, GTMaterials.Steel, 18])

	event.shaped('gregpacks:fluid_module_2', [
		'ABA',
		'CDC',
		'ABA'
	], {
		A: 'gtceu:aluminium_single_cable',
		B: 'gtceu:stainless_steel_drum',
		C: 'gtceu:ev_electric_pump',
		D: 'gregpacks:ev_module_base'
	}).id('tfg:shaped/gregpacks_fluid_module_2')
	TFGHelpers.registerMaterialInfo('gregpacks:fluid_module_2', [GTMaterials.Titanium, 14, GTMaterials.Aluminium, 5, GTMaterials.Rubber, 11, GTMaterials.Steel, 8, GTMaterials.StainlessSteel, 12])

	event.shaped('gregpacks:fluid_module_3', [
		'ABA',
		'CDC',
		'ABA'
	], {
		A: 'gtceu:niobium_titanium_single_cable',
		B: 'gtceu:tungsten_steel_drum',
		C: 'gtceu:luv_electric_pump',
		D: 'gregpacks:luv_module_base'
	}).id('tfg:shaped/gregpacks_fluid_module_3')
	TFGHelpers.clearMaterialInfo('gregpacks:fluid_module_3')

	// energy capacity module
	event.shaped('gregpacks:energy_module_1', [
		'ABA',
		'CDC',
		'ABA'
	], {
		A: 'gtceu:tin_single_cable',
		B: '#tfg:rubber_plates',
		C: '#gtceu:batteries/lv',
		D: 'gregpacks:lv_module_base'
	}).id('tfg:shaped/gregpacks_energy_module_1')
	TFGHelpers.registerMaterialInfo('gregpacks:energy_module_1', [GTMaterials.Tin, 2, GTMaterials.Rubber, 6])
	
	event.shaped('gregpacks:energy_module_2', [
		'ABA',
		'CDC',
		'ABA'
	], {
		A: 'gtceu:gold_single_cable',
		B: ['gtceu:silicone_rubber_plate', 'gtceu:styrene_butadiene_rubber_plate'],
		C: '#gtceu:batteries/hv',
		D: 'gregpacks:hv_module_base'
	}).id('tfg:shaped/gregpacks_energy_module_2')
	TFGHelpers.registerMaterialInfo('gregpacks:energy_module_2', [GTMaterials.Gold, 2, GTMaterials.Rubber, 4, GTMaterials.StainlessSteel, 4])
	
	event.shaped('gregpacks:energy_module_3', [
		'ABA',
		'CDC',
		'ABA'
	], {
		A: 'gtceu:platinum_single_cable',
		B: '#forge:plates/styrene_butadiene_rubber',
		C: '#gtceu:batteries/iv',
		D: 'gregpacks:iv_module_base'
	}).id('tfg:shaped/gregpacks_energy_module_3')
	TFGHelpers.clearMaterialInfo('gregpacks:energy_module_3')

	// charging module
	event.shaped('gregpacks:charging_module_1', [
		'ABA',
		'ADA',
		'CBC'
	], {
		A: 'gtceu:tin_quadruple_wire',
		B: '#gtceu:circuits/lv',
		C: 'gtceu:tin_single_cable',
		D: 'gregpacks:lv_module_base'
	}).id('tfg:shaped/gregpacks_charging_module_1')
	TFGHelpers.registerMaterialInfo('gregpacks:charging_module_1', [GTMaterials.Tin, 9])
	
	event.shaped('gregpacks:charging_module_2', [
		'ABA',
		'ADA',
		'CBC'
	], {
		A: 'gtceu:gold_quadruple_wire',
		B: '#gtceu:circuits/hv',
		C: 'gtceu:gold_single_cable',
		D: 'gregpacks:hv_module_base'
	}).id('tfg:shaped/gregpacks_charging_module_2')
	TFGHelpers.registerMaterialInfo('gregpacks:charging_module_2', [GTMaterials.Gold, 9, GTMaterials.StainlessSteel, 4])

	event.shaped('gregpacks:charging_module_3', [
		'ABA',
		'ADA',
		'CBC'
	], {
		A: 'gtceu:platinum_quadruple_wire',
		B: '#gtceu:circuits/iv',
		C: 'gtceu:platinum_single_cable',
		D: 'gregpacks:iv_module_base'
	}).id('tfg:shaped/gregpacks_charging_module_3')
	TFGHelpers.registerMaterialInfo('gregpacks:charging_module_3', [GTMaterials.Platinum, 9, GTMaterials.TungstenSteel, 4])

	// void module
	event.shaped('gregpacks:void_module_1', [
		'ACA',
		'DBD',
		'AEA'
	], {
		A: '#forge:string',
		B: 'gregpacks:lv_module_base',
		C: 'gtceu:item_voiding_cover',
		D: 'create:filter',
		E: '#forge:gems'
	}).id('tfg:shaped/gregpacks_void_module_1')
	TFGHelpers.registerMaterialInfo('gregpacks:void_module_1', [GTMaterials.Gold, 1, GTMaterials.Steel, 1, GTMaterials.Iron, 1])

	event.shaped('gregpacks:void_module_2', [
		'ACA',
		'DBF',
		'AEA'
	], {
		A: 'gtceu:copper_single_cable',
		B: 'gregpacks:mv_module_base',
		C: 'gtceu:advanced_item_voiding_cover',
		D: 'gtceu:item_filter',
		E: 'gtceu:mv_sensor',
		F: 'gtceu:item_tag_filter'
	}).id('tfg:shaped/gregpacks_void_module_2')
	TFGHelpers.clearMaterialInfo('gregpacks:void_module_2')

	// magnet module
	event.shaped('gregpacks:magnet_module_1', [
		'ACA',
		'EBE',
		'ADA'
	], {
		A: 'gtceu:tin_single_cable',
		B: 'gregpacks:lv_module_base',
		C: 'gtceu:lv_item_magnet',
		D: 'gtceu:lv_robot_arm',
		E: '#forge:rods/steel'
	}).id('tfg:shaped/gregpacks_magnet_module_1')
	TFGHelpers.registerMaterialInfo('gregpacks:magnet_module_1', [GTMaterials.Steel, 9, GTMaterials.Tin, 8.5, GTMaterials.Rubber, 13, GTMaterials.Copper, 6])

	event.shaped('gregpacks:magnet_module_2', [
		'ACA',
		'EBE',
		'ADA'
	], {
		A: 'gtceu:gold_single_cable',
		B: 'gregpacks:hv_module_base',
		C: 'gtceu:hv_item_magnet',
		D: 'gtceu:hv_robot_arm',
		E: 'gtceu:item_filter'
	}).id('tfg:shaped/gregpacks_magnet_module_2')
	TFGHelpers.clearMaterialInfo('gregpacks:magnet_module_2')

	// toolbelt module

	event.shaped('gregpacks:toolbelt_module', [
		'ECE',
		'DAD',
		'CBC'
	], {
		A: 'gregpacks:lv_module_base',
		B: '#create:toolboxes',
		C: 'sns:bound_leather_strip',
		D: '#forge:leather',
		E: 'sns:reinforced_fiber'
	}).id('tfg:shaped/gregpacks_toolbelt_module')
	TFGHelpers.clearMaterialInfo('gregpacks:toolbelt_module')

	event.recipes.tfc.no_remainder_shaped_crafting(
		event.shaped('gregpacks:toolbelt_module', [
			'EFE',
			'DAD',
			'CBC'
		], {
			A: '#forge:double_plates/wrought_iron',
			B: '#create:toolboxes',
			C: 'sns:leather_sack',
			D: '#forge:cloth',
			E: 'sns:reinforced_fabric',
			F: 'sns:buckle'
		})
	).id('tfg:shaped/gregpacks_toolbelt_module_iron')

	// misc modules

	event.shaped('gregpacks:crafting_module', [
		'DCD',
		'CAC',
		'DBD'
	], {
		A: 'gregpacks:lv_module_base',
		B: '#tfc:workbenches',
		C: 'sns:bound_leather_strip',
		D: 'sns:reinforced_fiber'
	}).id('tfg:shaped/gregpacks_crafting_module')
	TFGHelpers.clearMaterialInfo('gregpacks:crafting_module')

	event.shaped('gregpacks:stonecutter_module', [
		'DCD',
		'CAC',
		'DBD'
	], {
		A: 'gregpacks:lv_module_base',
		B: 'minecraft:stonecutter',
		C: 'sns:leather_strip',
		D: '#forge:string'
	}).id('tfg:shaped/gregpacks_stonecutter_module')
	TFGHelpers.clearMaterialInfo('gregpacks:stonecutter_module')

	event.recipes.tfc.no_remainder_shaped_crafting(
		event.shaped('gregpacks:feeding_module', [
			'BCB',
			'DAE',
			'FGF'
		], {
			A: 'gregpacks:mv_module_base',
			B: '#gtceu:circuits/mv',
			C: '#tfc:bowls',
			D: 'firmalife:spoon',
			E: '#forge:tools/knives',
			F: 'gtceu:mv_robot_arm',
			G: '#forge:cloth'
		})
	).id('tfg:shaped/gregpacks_feeding_module')
	TFGHelpers.clearMaterialInfo('gregpacks:feeding_module')

	event.shaped('gregpacks:maintenance_module', [
		'DEF',
		'BAC',
		'GHI'
	], {
		A: 'gregpacks:lv_module_base',
		B: 'gtceu:lv_robot_arm',
		C: 'gtceu:maintenance_detector_cover',
		D: '#forge:tools/screwdrivers',
		E: '#forge:tools/wrenches',
		F: '#forge:tools/wire_cutters',
		G: '#forge:tools/files',
		H: '#forge:tools/mallets',
		I: '#forge:tools/crowbars'
	}).id('tfg:shaped/gregpacks_maintenance_module')
	TFGHelpers.clearMaterialInfo('gregpacks:maintenance_module')

	event.shaped('gregpacks:oversize_module', [
		'ADA',
		'CBC',
		'ADA'
	], {
		A: 'gtceu:copper_single_cable',
		B: 'gregpacks:mv_module_base',
		C: 'gtceu:mv_electric_piston',
		D: '#gtceu:circuits/mv'
	}).id('tfg:shaped/gregpacks_oversize_module')	
	TFGHelpers.clearMaterialInfo('gregpacks:oversize_module')

	// Unused
	TFGHelpers.clearMaterialInfo('gregpacks:jetpack_module_1')
	TFGHelpers.clearMaterialInfo('gregpacks:jetpack_module_2')
	TFGHelpers.clearMaterialInfo('gregpacks:module_casting_mold')
	TFGHelpers.clearMaterialInfo('gregpacks:module_extruder_mold')



	// Converting from sophpacks
	event.remove({ mod: 'sophisticatedbackpacks' })

	event.shapeless('gregpacks:primitive_omnipack', ['sophisticatedbackpacks:backpack', '#tfg:backpack_converting'])
	event.shapeless('gregpacks:basic_omnipack', ['sophisticatedbackpacks:iron_backpack', '#tfg:backpack_converting'])
	event.shapeless('gregpacks:advanced_omnipack', ['sophisticatedbackpacks:gold_backpack', '#tfg:backpack_converting'])
	event.shapeless('gregpacks:elite_omnipack', ['sophisticatedbackpacks:netherite_backpack', '#tfg:backpack_converting'])

	event.recipes.tfc.extra_products_shapeless_crafting(
		'gregpacks:item_module_2',
		event.shapeless('gregpacks:advanced_omnipack', ['sophisticatedbackpacks:diamond_backpack', '#tfg:backpack_converting']))

	event.shapeless('gregpacks:lv_module_base', 'sophisticatedbackpacks:pickup_upgrade')
	event.shapeless('gregpacks:mv_module_base', 'sophisticatedbackpacks:advanced_pickup_upgrade')
	event.shapeless('gregpacks:lv_module_base', 'sophisticatedbackpacks:deposit_upgrade')
	event.shapeless('gregpacks:mv_module_base', 'sophisticatedbackpacks:advanced_deposit_upgrade')
	event.shapeless('gregpacks:lv_module_base', 'sophisticatedbackpacks:restock_upgrade')
	event.shapeless('gregpacks:mv_module_base', 'sophisticatedbackpacks:advanced_restock_upgrade')
	event.shapeless('gregpacks:lv_module_base', 'sophisticatedbackpacks:refill_upgrade')
	event.shapeless('gregpacks:mv_module_base', 'sophisticatedbackpacks:advanced_refill_upgrade')
	event.shapeless('gregpacks:ev_module_base', 'sophisticatedbackpacks:everlasting_upgrade')
	event.shapeless('gregpacks:lv_module_base', 'sophisticatedbackpacks:jukebox_upgrade')
	event.shapeless('gregpacks:mv_module_base', 'sophisticatedbackpacks:advanced_jukebox_upgrade')
	event.shapeless('gregpacks:lv_module_base', 'sophisticatedbackpacks:filter_upgrade')
	event.shapeless('gregpacks:mv_module_base', 'sophisticatedbackpacks:advanced_filter_upgrade')

	event.shapeless('gregpacks:magnet_module_1', 'sophisticatedbackpacks:magnet_upgrade')
	event.shapeless('gregpacks:magnet_module_2', 'sophisticatedbackpacks:advanced_magnet_upgrade')
	event.shapeless('gregpacks:void_module_1', 'sophisticatedbackpacks:void_upgrade')
	event.shapeless('gregpacks:void_module_2', 'sophisticatedbackpacks:advanced_void_upgrade')
	event.shapeless('gregpacks:crafting_module', 'sophisticatedbackpacks:crafting_upgrade')
	event.shapeless('gregpacks:item_module_2', 'sophisticatedbackpacks:stack_upgrade_starter_tier')
	event.shapeless('gregpacks:item_module_3', 'sophisticatedbackpacks:stack_upgrade_tier_1')
	event.shapeless('gregpacks:toolbelt_module', 'sophisticatedbackpacks:tool_swapper_upgrade')
	event.shapeless('gregpacks:fluid_module_1', 'sophisticatedbackpacks:tank_upgrade')
	event.shapeless('gregpacks:stonecutter_module', 'sophisticatedbackpacks:stonecutter_upgrade')
	event.shapeless('gregpacks:feeding_module', 'sophisticatedbackpacks:feeding_upgrade')

	event.recipes.tfc.extra_products_shapeless_crafting(
		'gregpacks:mv_module_base',
		event.shapeless('gregpacks:toolbelt_module', ['sophisticatedbackpacks:advanced_tool_swapper_upgrade']))

	event.recipes.tfc.extra_products_shapeless_crafting(
		'gregpacks:mv_module_base',
		event.shapeless('gregpacks:feeding_module', ['sophisticatedbackpacks:advanced_feeding_upgrade']))

	// Converting from toolbelt
	
	event.remove({ mod: 'toolbelt' })

	event.shapeless('gregpacks:toolbelt_module', ['toolbelt:belt', '#tfg:backpack_converting'])
}