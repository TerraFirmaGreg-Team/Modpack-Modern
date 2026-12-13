// priority: 0
"use strict";

/**
 * 
 * @param {Internal.RecipesEventJS} event 
 */
function registerImmersiveVehiclesRecipes(event) {

	event.remove({ mod: 'mts' });
	event.remove({ mod: 'mtsofficialpack' });
	event.remove({ mod: 'automotives' });
	event.remove({ mod: 'belroftmotors' });
	// TODO: remove
	event.remove({ mod: 'man_of_many_planes' });
	event.remove({ mod: 'immersive_aircraft' });


	// TODO: make airship convert into the new balloon
	event.shapeless('tfg:liquid_fuel_jetpack', 'immersive_aircraft:airship')
	event.shapeless('mts:mtsofficialpack.bell47g', 'immersive_aircraft:quadrocopter')
	event.shapeless('mts:mtsofficialpack.bell206_red', 'immersive_aircraft:cargo_airship')
	event.shapeless('mts:mtsofficialpack.trimotor_white', 'immersive_aircraft:warship')
	event.shapeless('mts:mtsofficialpack.pzl37los', 'immersive_aircraft:gyrodyne')
	event.shapeless('mts:automotives.biplane', 'man_of_many_planes:economy_plane')
	event.shapeless('mts:mtsofficialpack.pzlp11', 'immersive_aircraft:biplane')
	event.shapeless('mts:mtsofficialpack.e500_blackred', 'man_of_many_planes:scarlet_biplane')
	event.shapeless('mts:mtsofficialpack.comanche_red', 'immersive_aircraft:bamboo_hopper')

	registerImmersiveVehiclesToolsRecipes(event);
	registerImmersiveVehiclesVehicleRecipes(event);
	registerImmersiveVehiclesUpgradeRecipes(event);
	registerImmersiveVehiclesEnginesRecipes(event);
	registerImmersiveVehiclesPartsRecipes(event);
	registerImmersiveVehiclesGunsRecipes(event);

	event.recipes.gtceu.shaped('tfg:automotive_workshop', [
		'CDE',
		'BAB',
		'CDC'
	], {
		A: 'gtceu:lv_machine_hull',
		B: 'gtceu:lv_robot_arm',
		C: '#forge:single_cables/tin',
		D: '#gtceu:circuits/lv',
		E: 'mts:mts.fuelhose'
	}).id('tfg:shaped/automotive_workshop')
	.addMaterialInfo()

	const fuels = [
		{ name: 'syngas', fluid: 'tfg:syngas', eut: 128, makes_boosted: false },
		{ name: 'lpg', fluid: 'gtceu:lpg', eut: 320, makes_boosted: false },
		{ name: 'reformate', fluid: 'tfg:reformate_gas', eut: 384, makes_boosted: false },
		{ name: 'btx', fluid: 'tfg:btx_fuel', eut: 1824, makes_boosted: true },
		{ name: 'ethanol', fluid: 'gtceu:ethanol', eut: 192, makes_boosted: false },
		{ name: 'diesel', fluid: 'gtceu:diesel', eut: 384, makes_boosted: false },
		{ name: 'biodiesel', fluid: 'gtceu:bio_diesel', eut: 256, makes_boosted: false },
		{ name: 'cetane', fluid: 'gtceu:cetane_boosted_diesel', eut: 1024, makes_boosted: true },
		{ name: 'gasoline', fluid: 'gtceu:gasoline', eut: 1600, makes_boosted: true },
		{ name: 'hog', fluid: 'gtceu:high_octane_gasoline', eut: 3200, makes_boosted: true },
	];
	fuels.forEach(fuel => {
		event.recipes.gtceu.brewery(`tfg:${fuel.name}_to_vehicle_fuel`)
			.inputFluids(Fluid.of(fuel.fluid, 100))
			.outputFluids(Fluid.of('tfg:universal_vehicle_fuel', fuel.eut * 2))
			.duration(50)
			.EUt(GTValues.VA[GTValues.ULV])

		event.recipes.vintageimprovements.pressurizing(
			Fluid.of('tfg:universal_vehicle_fuel', fuel.eut * 2), Fluid.of(fuel.fluid, 100))
			.secondaryFluidOutput(0)
			.heated()
			.processingTime(50 * global.VINTAGE_IMPROVEMENTS_DURATION_MULTIPLIER)
			.id(`tfg:vi/pressurizing/${fuel.name}_to_vehicle_fuel`)

		//if (fuel.makes_boosted) {
		//	event.recipes.gtceu.brewery(`tfg:${fuel.name}_to_boosted_vehicle_fuel`)
		//		.inputFluids(Fluid.of(fuel.fluid, 100))
		//		.outputFluids(Fluid.of('tfg:universal_turbo_vehicle_fuel', fuel.eut * 1.2))
		//		.duration(50)
		//		.EUt(16)
		//}
	})


	// #region Refuellers/automation
	event.shaped('mts:mts.fuelpump', [
		' EB',
		'ADA',
		'ACA'
	], {
		A: '#forge:plates/wrought_iron',
		B: '#forge:dyes/red',
		C: '#gtceu:drums',
		D: 'mts:mts.fuelhose',
		E: '#forge:glass_panes'
	}).id('mts:mts.fuelpump')

	event.shaped('mts:mts.charger', [
		' EB',
		'ADA',
		'ACA'
	], {
		A: '#forge:plates/wrought_iron',
		B: '#forge:dyes/lime',
		C: 'createaddition:modular_accumulator',
		D: 'mts:mts.fuelhose',
		E: '#forge:glass_panes'
	}).id('mts:mts.charger')

	event.shaped('mts:mtsofficialpack.fuelpump', [
		' EB',
		'ADA',
		'ACA'
	], {
		A: '#forge:plates/wrought_iron',
		B: '#forge:dyes/yellow',
		C: '#gtceu:drums',
		D: 'mts:mts.fuelhose',
		E: '#forge:glass_panes'
	}).id('mts:mtsofficialpack.fuelpump')

	event.shaped('mts:mtsofficialpack.itemloader', [
		'A',
		'B'
	], {
		A: 'create:andesite_funnel',
		B: 'create:chute'
	}).id('mts:mtsofficialpack.itemloader')

	event.shaped('mts:mtsofficialpack.itemunloader', [
		'B',
		'A'
	], {
		A: 'create:andesite_funnel',
		B: 'create:chute'
	}).id('mts:mtsofficialpack.itemunloader')

	event.shaped('mts:mtsofficialpack.fluidloader', [
		'A',
		'B'
	], {
		A: '#gtceu:electric_pumps',
		B: 'create:spout'
	}).id('mts:mtsofficialpack.fluidloader')

	event.shaped('mts:mtsofficialpack.fluidunloader', [
		'A',
		'B'
	], {
		A: '#gtceu:electric_pumps',
		B: 'create:item_drain'
	}).id('mts:mtsofficialpack.fluidunloader')
	// #endregion

	// #region Blocks and props

	event.shaped('mts:mtsofficialpack.beacon_top', [
		' B ',
		'BAB',
		' B '
	], {
		A: 'gtceu:lv_emitter',
		B: '#forge:plates/invar'
	}).id('mts:mtsofficialpack.beacon_top')

	event.recipes.create.mechanical_crafting('mts:mtsofficialpack.beacon_tower_standard', [
		' A ',
		' B ',
		' B ',
		' B ',
		' B ',
		' B ',
		' B ',
		' B ',
		'CBD'
	], {
		A: 'mts:mtsofficialpack.beacon_top',
		B: 'gtceu:invar_frame',
		C: '#forge:dyes/red',
		D: '#forge:dyes/white'
	}).id('mts:mtsofficialpack.beacon_tower_standard')

	event.recipes.gtceu.assembler('mts:mtsofficialpack.beacon_tower_standard')
		.itemInputs('mts:mtsofficialpack.beacon_top', '8x gtceu:invar_frame', '#forge:dyes/red', '#forge:dyes/white')
		.itemOutputs('mts:mtsofficialpack.beacon_tower_standard')
		.EUt(GTValues.VHA[GTValues.ULV])
		.duration(100)
		.circuit(1)

	event.recipes.gtceu.assembler('mts:mtsofficialpack.beacon_tower_inverted')
		.itemInputs('mts:mtsofficialpack.beacon_top', '8x gtceu:invar_frame', '#forge:dyes/red', '#forge:dyes/white')
		.itemOutputs('mts:mtsofficialpack.beacon_tower_inverted')
		.EUt(GTValues.VHA[GTValues.ULV])
		.duration(100)
		.circuit(2)

	event.shapeless('mts:mtsofficialpack.beacon_tower_standard', ['mts:mtsofficialpack.beacon_tower_inverted'])
		.id('mts:shapeless/beacon_standard')

	event.shapeless('mts:mtsofficialpack.beacon_tower_inverted', ['mts:mtsofficialpack.beacon_tower_standard'])
		.id('mts:shapeless/beacon_inverted')

	event.shaped('mts:mtsofficialpack.signalcontroller', [
		'AB',
		'D '
	], {
		A: 'gtceu:ulv_machine_hull',
		B: 'gtceu:lv_emitter',
		D: '#gtceu:circuits/ulv'
	}).id('mts:mtsofficialpack.signalcontroller')

	event.shaped('mts:mtsofficialpack.telephonebooth', [
		'ABA',
		'ABA',
		'ABA'
	], {
		A: '#tfg:metal_bars',
		B: '#forge:glass_panes'
	}).id('mts:mtsofficialpack.telephonebooth')

	event.shaped('mts:mtsofficialpack.trafficcone', [
		' A ',
		'ABA'
	], {
		A: '#forge:plates/bakelite',
		B: '#forge:dyes/orange'
	}).id('mts:mtsofficialpack.trafficcone_bakelite')

	event.shaped('mts:mtsofficialpack.trafficcone', [
		' A ',
		'ABA'
	], {
		A: '#forge:plates/polyethylene',
		B: '#forge:dyes/orange'
	}).id('mts:mtsofficialpack.trafficcone_pe')

	event.shaped('8x mts:mtsofficialpack.pole_core', [
		'AB',
		'A '
	], {
		A: '#forge:rods/wrought_iron',
		B: '#forge:tools/wrenches'
	}).id('mts:mtsofficialpack.pole_core')

	event.shaped('4x mts:mtsofficialpack.pole_crossingsignal', [
		' D ',
		'AB ',
		'AC '
	], {
		A: '#forge:foils/wrought_iron',
		B: 'minecraft:red_stained_glass_pane',
		C: 'minecraft:green_stained_glass_pane',
		D: 'create:electron_tube'
	}).id('mts:mtsofficialpack.pole_crossingsignal')

	event.shaped('4x mts:mtsofficialpack.pole_flashingsignal_red', [
		' D',
		'AB'
	], {
		A: '#forge:foils/wrought_iron',
		B: 'minecraft:red_stained_glass_pane',
		D: 'create:electron_tube'
	}).id('mts:mtsofficialpack.pole_flashingsignal_red')

	event.shaped('4x mts:mtsofficialpack.pole_flashingsignal_yellow', [
		' D',
		'AB'
	], {
		A: '#forge:foils/wrought_iron',
		B: 'minecraft:yellow_stained_glass_pane',
		D: 'create:electron_tube'
	}).id('mts:mtsofficialpack.pole_flashingsignal_yellow')

	event.shaped('4x mts:mtsofficialpack.pole_trafficsignal', [
		'AB ',
		'ACE',
		'AD '
	], {
		A: '#forge:foils/wrought_iron',
		B: 'minecraft:red_stained_glass_pane',
		C: 'minecraft:yellow_stained_glass_pane',
		D: 'minecraft:green_stained_glass_pane',
		E: 'create:electron_tube'
	}).id('mts:mtsofficialpack.pole_trafficsignal')

	event.shaped('4x mts:mtsofficialpack.pole_streetlight', [
		' D ',
		'AB '
	], {
		A: '#forge:foils/wrought_iron',
		B: 'minecraft:glowstone',
		D: 'create:electron_tube'
	}).id('mts:mtsofficialpack.pole_streetlight')

	const road_signs = Ingredient.of('#mts:road_signs').itemIds.toArray().map(String);
	road_signs.forEach(sign => {
		event.stonecutting(Item.of(sign).withCount(8), '#forge:plates/invar')
			.id(global.linuxUnfucker(`mts:stonecutting/${sign}_invar`))
		event.stonecutting(sign, '#mts:road_signs')
			.id(global.linuxUnfucker(`mts:stonecutting/${sign}`))
	})

	event.shapeless('mts:mtsofficialpack.prop1', ['#forge:chests/wooden', '#tfg:bullet_casings'])
		.id('tfg:shapeless/mts_prop1')
	event.shapeless('mts:mtsofficialpack.prop2', ['#tfg:bullet_casings', '#tfg:bullet_casings', '#forge:dyes/white'])
		.id('tfg:shapeless/mts_prop2')
	event.shapeless('mts:mtsofficialpack.prop3', ['#tfg:bullet_casings', '#tfg:bullet_casings', '#forge:dyes/black'])
		.id('tfg:shapeless/mts_prop3')
	event.shapeless('mts:mtsofficialpack.prop4', ['#forge:ingots/invar', '#tfg:bullet_casings'])
		.id('tfg:shapeless/mts_prop4')
	event.shapeless('mts:mtsofficialpack.prop5', ['#tfg:bullet_casings', '#tfg:bullet_casings'])
		.id('tfg:shapeless/mts_prop5')
	// #endregion

	// #region Parts

	//Scaffolding Frame
	event.shaped('tfg:scaffolding_frame', [
		' A ',
		'ABA',
		' A '
	], {
		A: '#forge:rods/wooden',
		B: '#forge:cloth'
	}).id('tfg:shaped/scaffolding_frame');

	//Airship Hull
	event.shaped('tfg:airship_hull', [
		'A B',
		'CCC',
		'CCC'
	], {
		A: '#forge:tools/saws',
		B: '#forge:tools/hammers',
		C: 'gtceu:treated_wood_trapdoor'
	}).id('tfg:shaped/airship_hull');
	event.recipes.gtceu.assembler('tfg:assembler/airship_hull')
		.itemInputs('6x gtceu:treated_wood_trapdoor')
		.itemOutputs('tfg:airship_hull')
		.duration(40)
		.circuit(1)
		.EUt(GTValues.VHA[GTValues.ULV]);

	//Airship Balloon
	event.recipes.tfc.damage_inputs_shaped_crafting(
		event.shaped('tfg:airship_balloon', [
			'ABA',
			'BAB',
			'ACA'
		], {
			A: '#forge:string',
			B: 'firmaciv:small_triangular_sail',
			C: '#tfc:sewing_needles'
		})
	).id('tfg:shaped/airship_balloon')

	event.recipes.gtceu.assembler('tfg:assembler/airship_balloon')
		.itemInputs('3x firmaciv:small_triangular_sail', '4x #forge:string')
		.itemOutputs('tfg:airship_balloon')
		.duration(40)
		.circuit(1)
		.EUt(GTValues.VHA[GTValues.ULV])

	// Sparkplug

	event.shaped('mts:mtsofficialpack.sparkplug', [
		'BBG',
		'EA ',
		'DD '
	], {
		A: 'tfg:spark_plug_casing',
		B: '#forge:bolts/copper',
		D: '#forge:foils/steel',
		E: '#forge:single_wires/tin',
		G: '#forge:tools/screwdrivers'
	}).id('mts:mtsofficialpack.sparkplug')

	event.recipes.gtceu.assembler('mts:mtsofficialpack.sparkplug_lv')
		.itemInputs('tfg:spark_plug_casing', '#forge:bolts/copper', '#forge:foils/steel', '#forge:fine_wires/tin')
		.itemOutputs('mts:mtsofficialpack.sparkplug')
		.duration(60)
		.EUt(GTValues.VHA[GTValues.LV])

	event.recipes.gtceu.assembler('mts:mtsofficialpack.sparkplug_mv')
		.itemInputs('2x tfg:spark_plug_casing', '#forge:bolts/chromium', '#forge:foils/aluminium', '#forge:fine_wires/copper')
		.itemOutputs('2x mts:mtsofficialpack.sparkplug')
		.duration(60)
		.EUt(GTValues.VHA[GTValues.MV])

	event.recipes.gtceu.assembler('mts:mtsofficialpack.sparkplug_hv')
		.itemInputs('4x tfg:spark_plug_casing', '#forge:bolts/platinum', '#forge:foils/stainless_steel', '#forge:fine_wires/gold')
		.itemOutputs('4x mts:mtsofficialpack.sparkplug')
		.duration(60)
		.EUt(GTValues.VHA[GTValues.HV])

	event.recipes.gtceu.alloy_smelter('tfg:spark_plug_casing_fireclay')
		.itemInputs('2x tfc:fire_clay')
		.notConsumable('gtceu:tiny_pipe_casting_mold')
		.itemOutputs('tfg:spark_plug_casing')
		.duration(100)
		.EUt(GTValues.VHA[GTValues.LV])

	event.recipes.gtceu.alloy_smelter('tfg:spark_plug_casing_alumina')
		.itemInputs('2x #tfg:aluminium_oxide')
		.notConsumable('gtceu:tiny_pipe_casting_mold')
		.itemOutputs('tfg:spark_plug_casing')
		.duration(100)
		.EUt(GTValues.VHA[GTValues.LV])

	// Headlights

	event.recipes.gtceu.assembler('mts:mtsofficialpack.headlight_silver')
		.itemInputs('2x #forge:foils/silver', '#forge:glass', '#forge:single_cables/tin')
		.inputFluids(Fluid.of('gtceu:glowstone', 144))
		.itemOutputs('mts:mtsofficialpack.headlight')
		.duration(50)
		.EUt(GTValues.VHA[GTValues.LV])

	event.recipes.gtceu.assembler('mts:mtsofficialpack.headlight_platinum')
		.itemInputs('2x #forge:foils/platinum', '#forge:glass', '#forge:single_cables/gold')
		.inputFluids(Fluid.of('gtceu:glowstone', 144))
		.itemOutputs('4x mts:mtsofficialpack.headlight')
		.duration(50)
		.EUt(GTValues.VHA[GTValues.MV])

	// #endregion
}