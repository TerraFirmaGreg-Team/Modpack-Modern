"use strict";

function registerTFGMultiblockRecipes(event) {

	// Multi-Smelter
	event.shaped('gtceu:multi_smelter', [
		'AAA',
		'BCB',
		'DBD'
	], {
		A: 'gtceu:hp_steam_furnace',
		B: '#gtceu:circuits/hv',
		C: 'gtceu:heatproof_machine_casing',
		D: 'gtceu:copper_single_cable'
	}).id('gtceu:shaped/multi_furnace')

	event.shaped('gtceu:multi_smelter', [
		'AAA',
		'BCB',
		'DBD'
	], {
		A: 'gtceu:lv_electric_furnace',
		B: '#gtceu:circuits/hv',
		C: 'gtceu:heatproof_machine_casing',
		D: 'gtceu:copper_single_cable'
	}).id('gtceu:shaped/multi_furnace2')

	// Electric Blast Furnace
	event.shaped('gtceu:electric_blast_furnace', [
		'AAA',
		'BCB',
		'DBD'
	], {
		A: 'gtceu:hp_steam_furnace',
		B: '#gtceu:circuits/lv',
		C: 'gtceu:heatproof_machine_casing',
		D: 'gtceu:tin_single_cable'
	}).id('gtceu:shaped/electric_blast_furnace')

	event.shaped('gtceu:electric_blast_furnace', [
		'AAA',
		'BCB',
		'DBD'
	], {
		A: 'gtceu:lv_electric_furnace',
		B: '#gtceu:circuits/lv',
		C: 'gtceu:heatproof_machine_casing',
		D: 'gtceu:tin_single_cable'
	}).id('gtceu:shaped/electric_blast_furnace2')

	// TFG customs
	event.recipes.gtceu.shaped('tfg:electric_greenhouse', [
		'ABA',
		'CDC',
		'BCB'
	], {
		A: '#gtceu:circuits/mv',
		B: '#forge:single_cables/copper',
		C: 'tfc:compost',
		D: 'gtceu:steel_machine_casing'
	}).addMaterialInfo().id('tfg:shaped/electric_greenhouse')

	event.recipes.gtceu.shaped('tfg:steam_bloomery', [
		'CEC',
		'DAD',
		'CBC'
	], {
		A: 'tfc:bloomery',
		B: '#forge:frames/bronze',
		C: '#forge:rods/black_steel',
		D: '#forge:screws/wrought_iron',
		E: '#forge:tools/wrenches'
	}).addMaterialInfo().id('tfg:shaped/steam_bloomery')

	event.recipes.gtceu.shaped('tfg:steam_thermal_centrifuge', [
		'ACA',
		'DBD',
		'ACA'
	], {
		A: '#forge:plates/brass',
		B: 'create:flywheel',
		C: ChemicalHelper.get(TagPrefix.gear, GTMaterials.Invar, 1),
		D: '#gtceu:circuits/lv'
	}).addMaterialInfo().id('tfg:shaped/steam_thermal_centrifuge')

	event.recipes.gtceu.shaped('tfg:steam_fuser', [
		'ABA',
		'ACA',
		'ABA'
	], {
		A: '#forge:plates/bronze',
		B: 'gtceu:potin_large_fluid_pipe',
		C: 'gtceu:hp_steam_alloy_smelter'
	}).addMaterialInfo().id('gtceu:shaped/steam_fuser')

	event.recipes.gtceu.shaped('tfg:steam_squasher', [
		'ABA',
		'ACA',
		'ABA'
	], {
		A: '#forge:plates/bronze',
		B: 'gtceu:potin_large_fluid_pipe',
		C: 'gtceu:hp_steam_compressor'
	}).addMaterialInfo().id('gtceu:shaped/steam_squasher')

	event.recipes.gtceu.shaped('tfg:steam_presser', [
		'ADA',
		'ACA',
		'ABA'
	], {
		A: '#forge:plates/bronze',
		B: 'tfc:metal/anvil/steel',
		C: 'gtceu:hp_steam_forge_hammer',
		D: 'gtceu:potin_large_fluid_pipe'
	}).addMaterialInfo().id('gtceu:shaped/steam_presser')

	event.recipes.gtceu.shaped('tfg:ostrum_linear_accelerator', [
		'USU',
		'WZW',
		'PTP'
	], {
		S: 'tfg:casings/machine_casing_vacuum_engine_intake',
		Z: 'gtceu:ev_machine_hull',
		W: '#gtceu:circuits/ev',
		U: '#forge:double_plates/stellite_100',
		T: '#forge:single_cables/aluminium',
		P: 'gtceu:ev_electric_pump'
	}).addMaterialInfo().id('tfg:shaped/ostrum_linear_accelerator')

	event.recipes.gtceu.shaped('tfg:heat_battery_mk1', [
		'USU',
		'WZW',
		'PTP'
	], {
		S: 'tfg:casings/heat_pipe_casing',
		Z: 'gtceu:ev_machine_hull',
		W: '#gtceu:circuits/ev',
		U: '#forge:dense_plates/silicon',
		T: '#forge:single_cables/aluminium',
		P: 'gtceu:hv_field_generator'
	}).addMaterialInfo().id('tfg:shaped/heat_battery_mk1')

	event.recipes.gtceu.assembler('tfg:ostrum_harvester')
		.itemInputs(
			'1x gtceu:ev_machine_hull',
			'4x #gtceu:circuits/ev',
			'4x gtceu:ev_electric_motor',
			'4x #forge:rotors/black_steel',
			'4x gtceu:ev_electric_pump',
			'4x #forge:gears/desh')
		.itemOutputs('tfg:ostrum_harvester')
		.duration(400)
		.EUt(GTValues.VA[GTValues.EV])
		.circuit(2)

	event.recipes.gtceu.assembler('tfg:moon_dust_harvester')
		.itemInputs(
			'1x gtceu:hv_machine_hull',
			'4x #gtceu:circuits/hv',
			'4x gtceu:hv_electric_motor',
			'4x #forge:rotors/stainless_steel',
			'4x gtceu:hv_electric_pump',
			'4x #forge:gears/rocket_alloy_t1')
		.itemOutputs('tfg:moon_dust_harvester')
		.duration(400)
		.EUt(GTValues.VA[GTValues.HV])
		.circuit(2)

	event.recipes.gtceu.shaped('tfg:evaporation_tower', [
		'TUT',
		'WZW',
		'TUT'
	], {
		T: '#gtceu:circuits/iv',
		W: 'gtceu:ev_electric_pump',
		U: '#forge:double_wires/nichrome',
		Z: 'gtceu:ev_machine_hull'
	}).addMaterialInfo().id('tfg:shaped/evaporation_tower')

	event.recipes.gtceu.shaped('deafission:fission_reactor_mk1', [
		'TUT',
		'WZW',
		'TUT'
	], {
		T: 'gtceu:atomic_casing',
		W: '#gtceu:circuits/ev',
		U: 'gtceu:hv_field_generator',
		Z: 'gtceu:ev_machine_hull'
	}).addMaterialInfo().id('tfg:shaped/fission_reactor_mk1')

	event.recipes.gtceu.shaped('deafission:fission_reactor_smr1', [
		'TUT',
		'WZW',
		'TUT'
	], {
		T: 'gtceu:atomic_casing',
		W: '#gtceu:circuits/iv',
		U: 'gtceu:ev_field_generator',
		Z: 'gtceu:iv_machine_hull'
	}).addMaterialInfo().id('tfg:shaped/fission_reactor_smr1')

	event.recipes.gtceu.shaped('tfg:smr_generator', [
		'TUT',
		'WZW',
		'TUT'
	], {
		T: 'tfg:casings/machine_casing_desh_ptfe',
		W: '#gtceu:circuits/iv',
		U: 'gtceu:ev_field_generator',
		Z: 'gtceu:iv_machine_hull'
	}).addMaterialInfo().id('tfg:shaped/smr_generator')

	event.recipes.gtceu.shaped('gtceu:nuclear_fuel_factory', [
		'TUT',
		'WZW',
		'TBT'
	], {
		T: 'gtceu:atomic_casing',
		W: '#gtceu:circuits/ev',
		U: 'gtceu:ev_emitter',
		Z: 'gtceu:ev_machine_hull',
		B: 'gtceu:ev_robot_arm'
	}).addMaterialInfo().id('tfg:shaped/nuclear_fuel_factory')

	event.recipes.gtceu.shaped('tfg:heat_exchanger', [
		'TUT',
		'WZW',
		'GBG'
	], {
		T: 'gtceu:high_temperature_smelting_casing',
		W: '#gtceu:circuits/ev',
		U: 'gtceu:ev_sensor',
		Z: 'gtceu:ev_machine_hull',
		B: 'gtceu:ev_fluid_regulator',
		G: '#forge:gears/ostrum_iodide'
	}).addMaterialInfo().id('tfg:shaped/heat_exchanger')

	event.recipes.gtceu.shaped('tfg:nuclear_turbine', [
		'CTC',
		'TZT',
		'BTB'
	], {
		T: '#forge:gears/magnalium',
		Z: 'gtceu:ev_machine_hull',
		B: 'gtceu:ultimet_large_item_pipe',
		C: '#gtceu:circuits/ev'
	}).addMaterialInfo().id('tfg:shaped/nuclear_turbine')

	event.recipes.gtceu.shaped('tfg:coal_liquefaction_tower', [
		'ABA',
		'CDC',
		'EFE'
	], {
		A: '#forge:double_wires/cupronickel',
		B: 'gtceu:aluminium_drum',
		C: '#gtceu:circuits/mv',
		D: 'gtceu:mv_machine_hull',
		E: 'gtceu:solid_machine_casing',
		F: 'gtceu:mv_electric_piston'
	}).addMaterialInfo().id('gtceu:shaped/coal_liquefaction_tower')

	event.recipes.gtceu.shaped('tfg:high_temp_precision_fabricator', [
		'BEB',
		'CAC',
		'DFD'
	], {
		A: 'gtceu:mv_machine_hull',
		B: 'gtceu:mv_robot_arm',
		C: '#gtceu:circuits/mv',
		D: '#forge:double_wires/cupronickel',
		E: '#forge:single_cables/copper',
		F: 'tfg:casings/sterling_silver_casing'
	}).addMaterialInfo().id('tfg:shaped/high_temp_precision_fabricator')

	event.remove({output: 'gtceu:active_transformer'})

	event.recipes.gtceu.assembler('tfg:active_power_transformer')
		.itemInputs('1x gtceu:ev_transformer_1a', '1x #gtceu:circuits/ev', '8x gtceu:uranium_triplatinum_single_wire',
					'2x gtceu:mpic_chip')
		.inputFluids(Fluid.of('gtceu:ostrum_iodide', 288))
		.itemOutputs('tfg:active_power_transformer')
		.duration(300)
		.EUt(GTValues.VA[GTValues.EV])
		.circuit(2)

	// Large Bronze Boiler

	event.recipes.gtceu.shaped('tfg:large_bronze_boiler', [
		'ABA',
		'BCB',
		'ABA'
	], {
		A: '#forge:quadruple_wires/tin',
		B: '#gtceu:circuits/ulv',
		C: Item.of('gtceu:bronze_firebox_casing')
	}).addMaterialInfo().id('tfg:shaped/large_bronze_boiler')

	// Large Steam Turbine

	event.recipes.gtceu.shaped('tfg:large_steam_turbine', [
		'ABE',
		'BCB',
		'DBD'
	], {
		A: Item.of('gtceu:red_steel_gear'),
		B: '#gtceu:circuits/hv',
		C: Item.of('gtceu:hv_machine_hull'),
		D: Item.of('#forge:huge_fluid_pipes/stainless_steel'),
		E: Item.of('gtceu:blue_steel_gear')
	}).addMaterialInfo().id('tfg:shaped/large_steam_turbine')

	event.replaceInput({ id: 'gtceu:shaped/casing_steel_turbine_casing'}, 'gtceu:magnalium_plate', 'gtceu:double_magnalium_plate')
	event.replaceInput({ id: 'gtceu:assembler/casing_steel_turbine'}, 'gtceu:magnalium_plate', 'gtceu:double_magnalium_plate')

	// Gas Well

	event.recipes.gtceu.shaped('tfg:gas_well', [
		'ABA',
		'BCB',
		'DBD'
	], {
		A: Item.of('gtceu:small_steel_gear'),
		B: '#gtceu:circuits/ulv',
		C: Item.of('gtceu:ulv_machine_hull'),
		D: Item.of('#forge:normal_fluid_pipes/steel')
	}).addMaterialInfo().id('tfg:shaped/gas_well')

	// Pastoral Rancher

	event.recipes.tfc.no_remainder_shaped_crafting(
		event.shaped('tfg:pastoral_engine', [
			'ABA',
			'DCE',
			'ABA'
		], {
			A: Item.of('gtceu:copper_single_cable'),
			B: '#gtceu:circuits/mv',
			C: Item.of('gtceu:steel_machine_casing'),
			D: ['tfc:metal/shears/red_steel', 'tfc:metal/shears/blue_steel'],
			E: 'minecraft:bucket'
		})).id('tfg:shaped/pastoral_engine')

	// Geologic Vulcanizer

	event.recipes.gtceu.shaped('tfg:ore_processing_beneath', [
		'ABC',
		'DED',
		'FGF'
	], {
		A: Item.of('gtceu:lv_ore_washer'),
		B: Item.of('gtceu:lv_thermal_centrifuge'),
		C: Item.of('gtceu:lv_macerator'),
		D: '#gtceu:circuits/lv',
		E: Item.of('gtceu:industrial_steam_casing'),
		F: Item.of('gtceu:bronze_normal_fluid_pipe'),
		G: Item.of('gtceu:tin_single_cable')
	}).addMaterialInfo().id('tfg:shaped/ore_processing_beneath')

	// ME Assembler

	event.recipes.gtceu.shaped('tfg:me_assembler', [
		'ABA',
		'DCD',
		'ABA'
	], {
		A: Item.of('ae2:charged_certus_quartz_crystal'),
		B: Item.of('ae2:spatial_pylon'),
		C: '#gtceu:circuits/hv',
		D: Item.of('tfg:casings/machine_casing_ptfe_black')
	}).addMaterialInfo().id('tfg:shaped/me_assembler')

	// Budding Charger

	event.recipes.gtceu.shaped('tfg:budding_charge', [
		'DAD',
		'BCB',
		'DAD'
	], {
		A: Item.of('ae2:cell_component_1k'),
		B: Item.of('ae2:spatial_pylon'),
		D: '#gtceu:circuits/hv',
		C: Item.of('tfg:casings/machine_casing_ptfe_black')
	}).addMaterialInfo().id('tfg:shaped/budding_charge')

	// ME Redstone Port

	event.recipes.gtceu.assembler('tfg:me_assembler_redstone_port')
		.itemInputs('tfg:casings/machine_casing_ptfe_black', 'gtceu:activity_detector_cover')
		.itemOutputs('tfg:me_assembler_redstone_port')
		.duration(20*30)
		.circuit(1)
		.EUt(GTValues.VA[GTValues.LV])
		.addMaterialInfo(true)

	// Exhaust Vent

	event.recipes.gtceu.shaped('tfg:rotor_vent', [
		'CD ',
		'BA ',
		'   '
	], {
		A: Item.of('gtceu:black_steel_rotor'),
		B: '#tfg:metal_bars',
		C: 'gtceu:mv_machine_hull',
		D: Item.of('gtceu:mv_electric_motor')
	}).addMaterialInfo().id('tfg:shaped/rotor_vent')

	// Heat Pump
	event.recipes.gtceu.assembler('tfg:assembler/heat_pump')
		.itemInputs(
			'2x #forge:single_cables/copper',
			'2x gtceu:mv_electric_pump',
			'2x #gtceu:circuits/mv',
			'gtceu:mv_machine_hull'
		)
		.inputFluids(Fluid.of('tfg:chlorodifluoromethane', 6000))
		.itemOutputs('1x tfg:heat_pump')
		.duration(20*10)
		.circuit(3)
		.addMaterialInfo(true)
		.EUt(GTValues.VA[GTValues.LV])

	// Oxygen Distributor
	event.recipes.gtceu.shaped('tfg:oxygen_distributor', [
		'ABA',
		'DCD',
		'ABA'
	], {
		A: 'gtceu:hv_electric_pump',
		B: 'gtceu:filter_casing',
		C: 'gtceu:hv_machine_hull',
		D: '#gtceu:circuits/hv'
	}).addMaterialInfo().id('tfg:shaped/oxygen_distributor')

	// Higgs Emitter
	event.recipes.gtceu.shaped('tfg:higgs_emitter', [
		'ABA',
		'CDC',
		'ACA'
	], {
		A: 'gtceu:magnetic_neodymium_rod',
		B: 'gtceu:hv_field_generator',
		C: 'gtceu:desh_frame',
		D: 'gtceu:ev_machine_hull'
	}).addMaterialInfo().id('tfg:shaped/higgs_emitter')

	// Ore Grinder

	event.recipes.gtceu.shaped(Item.of('tfg:ore_grinder'), [
		'ABC',
		'DDE',
		'FFD'
	], {
		A: Item.of('gtceu:lv_electric_piston'),
		B: Item.of('gtceu:lv_electric_motor'),
		C: Item.of('minecraft:emerald'),
		D: Item.of('gtceu:tin_single_cable'),
		E: Item.of('gtceu:lv_machine_hull'),
		F: '#gtceu:circuits/lv',
	}).addMaterialInfo().id('tfg:shaped/ore_grinder')

	event.recipes.gtceu.shaped(Item.of('tfg:ore_bath'), [
		'ABA',
		'CDC',
		'EFG'
	], {
		A: Item.of('gtceu:tin_rotor'),
		B: Item.of('minecraft:glass'),
		C: '#gtceu:circuits/lv',
		D: Item.of('gtceu:lv_machine_hull'),
		E: Item.of('gtceu:lv_pump'),
		F: Item.of('gtceu:tin_single_cable'),
		G: Item.of('gtceu:lv_conveyor_module'),
	}).addMaterialInfo().id('tfg:shaped/ore_bath')

	event.recipes.gtceu.shaped(Item.of('tfg:ore_thermal_centrifuge'), [
		'ABA',
		'CDC',
		'EBE'
	], {
		A: '#gtceu:circuits/lv',
		B: Item.of('gtceu:lv_electric_motor'),
		C: Item.of('gtceu:nickel_quadruple_wire'),
		D: Item.of('gtceu:lv_machine_hull'),
		E: Item.of('gtceu:tin_single_cable')
	}).addMaterialInfo().id('tfg:shaped/ore_thermal_centrifuge')

	// Multi Generators

	event.recipes.gtceu.shaped(Item.of('tfg:large_steam_generator'), [
		'BEB',
		'CDC',
		'ABA'
	], {
		A: Item.of('gtceu:lv_robot_arm'),
		B: Item.of('gtceu:steel_huge_fluid_pipe'),
		C: Item.of('gtceu:cobalt_brass_rotor'),
		D: Item.of('gtceu:lv_machine_hull'),
		E: '#gtceu:circuits/lv',
	}).addMaterialInfo().id('tfg:shaped/large_steam_generator')

	event.recipes.gtceu.shaped(Item.of('tfg:large_combustion_generator'), [
		'BEB',
		'ADA',
		'CCC'
	], {
		A: Item.of('gtceu:lv_robot_arm'),
		B: Item.of('gtceu:lv_electric_piston'),
		C: Item.of('gtceu:steel_gear'),
		D: Item.of('gtceu:lv_machine_hull'),
		E: '#gtceu:circuits/lv',
	}).addMaterialInfo().id('tfg:shaped/large_combustion_generator')

	event.recipes.gtceu.shaped(Item.of('tfg:large_gas_generator'), [
		'DBD',
		'BCB',
		'DAD'
	], {
		A: Item.of('gtceu:lv_robot_arm'),
		B: Item.of('gtceu:tin_rotor'),
		C: Item.of('gtceu:lv_machine_hull'),
		D: '#gtceu:circuits/lv',
	}).addMaterialInfo().id('tfg:shaped/large_gas_generator')

	// Exhaust Vent

	const EXHAUST_TIERS = {
		lv: { hugePipe: 'steel',           steamRotor: 'cobalt_brass',   gasRotor: 'tin',    gear: 'steel' },
		mv: { hugePipe: 'aluminium',	   steamRotor: 'magnalium',      gasRotor: 'bronze', gear: 'aluminium' },
		hv: { hugePipe: 'stainless_steel', steamRotor: 'vanadium_steel', gasRotor: 'steel',  gear: 'stainless_steel' }
	}

	const STEAM_EXHAUST_TIERS = ['lv', 'mv']
	const COMBUSTION_EXHAUST_TIERS = ['lv', 'mv', 'hv']
	const GAS_EXHAUST_TIERS = ['lv', 'mv', 'hv']

		STEAM_EXHAUST_TIERS.forEach(tier => {
			const m = EXHAUST_TIERS[tier]
			event.recipes.gtceu.shaped(`tfg:casings/steam_exhaust_${tier}`, [
				'ABA',
				'BCB',
				'ABA'
			], {
				A: `gtceu:${m.hugePipe}_huge_fluid_pipe`,
				B: `gtceu:${m.steamRotor}_rotor`,
				C: `gtceu:${tier}_machine_hull`
			}).addMaterialInfo().id(`tfg:shaped/casings/steam_exhaust_${tier}`)
		})

		COMBUSTION_EXHAUST_TIERS.forEach(tier => {
			const m = EXHAUST_TIERS[tier]
			event.recipes.gtceu.shaped(`tfg:casings/combustion_exhaust_${tier}`, [
				'ACA',
				'BDB',
				'ACA'
			], {
				A: `gtceu:${tier}_electric_motor`,
				B: `gtceu:${tier}_electric_piston`,
				C: `gtceu:${m.gear}_gear`,
				D: `gtceu:${tier}_machine_hull`
			}).addMaterialInfo().id(`tfg:shaped/casings/combustion_exhaust_${tier}`)
		})

		GAS_EXHAUST_TIERS.forEach(tier => {
			const m = EXHAUST_TIERS[tier]
			event.recipes.gtceu.shaped(`tfg:casings/gas_exhaust_${tier}`, [
				'BDB',
				'DCD',
				'BDB'
			], {
				//A: `gtceu:${tier}_robot_arm`,
				B: `gtceu:${m.gasRotor}_rotor`,
				C: `gtceu:${tier}_machine_hull`,
				D: `gtceu:${tier}_electric_motor`
			}).addMaterialInfo().id(`tfg:shaped/casings/gas_exhaust_${tier}`)
		})

	// Dynamic Tank Controller

	event.recipes.gtceu.shaped(Item.of('tfg:dynamic_tank'), [
		' A ',
		'BCD',
		' A '
	], {
		A: '#forge:rings/copper',
		B: '#forge:tools/mallets',
		C: Item.of('tfg:casings/dynamic_tank_wall'),
		D: '#forge:tools/saws'
	}).addMaterialInfo().id('tfg:shaped/dynamic_tank')

	event.recipes.gtceu.assembler('tfg:dynamic_tank')
		.itemInputs(Item.of('tfg:casings/dynamic_tank_wall', 1), Ingredient.of('#forge:rings/copper', 2))
		.itemOutputs(Item.of('tfg:dynamic_tank', 1))
		.circuit(2)
		.duration(20*2)
		.EUt(GTValues.VA[GTValues.ULV])

	// Dynamic Tank Wall

	event.recipes.tfc.barrel_sealed(12000)
		.inputs('minecraft:hay_block', TFC.fluidStackIngredient('gtceu:concrete', 100))
		.outputItem('2x tfg:casings/dynamic_tank_wall')
		.id('tfg:barrel/dynamic_tank_wall_hay')

	event.recipes.gtceu.welder('tfg:dynamic_tank_wall_hay')
		.itemInputs(Item.of('minecraft:hay_block'))
		.inputFluids(Fluid.of('gtceu:concrete', 100))
		.itemOutputs(Item.of('tfg:casings/dynamic_tank_wall', 2))
		.circuit(4)
		.duration(20*5)
		.EUt(GTValues.VA[GTValues.ULV])

	event.recipes.tfc.barrel_sealed(12000)
		.inputs('rnr:roof_frame', TFC.fluidStackIngredient('gtceu:concrete', 100))
		.outputItem('1x tfg:casings/dynamic_tank_wall')
		.id('tfg:barrel/dynamic_tank_wall_frame')

	event.recipes.gtceu.welder('tfg:dynamic_tank_wall_frame')
		.itemInputs(Item.of('rnr:roof_frame'))
		.inputFluids(Fluid.of('gtceu:concrete', 100))
		.itemOutputs(Item.of('tfg:casings/dynamic_tank_wall', 1))
		.circuit(4)
		.duration(20*5)
		.EUt(GTValues.VA[GTValues.ULV])

	// Dynamic Tank Valve

	event.recipes.gtceu.shaped(Item.of('tfg:dynamic_tank_valve'), [
		' A ',
		'BCD',
		' E '
	], {
		A: '#forge:rings/copper',
		B: '#forge:tools/mallets',
		C: Item.of('tfg:casings/dynamic_tank_wall'),
		D: '#forge:tools/saws',
		E: '#forge:rotors/copper'
	}).addMaterialInfo().id('tfg:shaped/dynamic_tank_valve')

	event.recipes.gtceu.assembler('tfg:dynamic_tank_valve')
		.itemInputs(Item.of('tfg:casings/dynamic_tank_wall', 1), Ingredient.of('#forge:rings/copper', 1), Ingredient.of('#forge:rotors/copper', 1))
		.itemOutputs(Item.of('tfg:dynamic_tank_valve', 1))
		.circuit(3)
		.duration(20*2)
		.EUt(GTValues.VA[GTValues.ULV])
	
}