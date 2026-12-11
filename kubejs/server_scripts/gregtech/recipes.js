// priority: 0
"use strict";

/**
 * 
 * @param {Internal.RecipesEventJS} event 
 */
const registerGTCEURecipes = (event) => {

	registerGTCEURecyclingRecipes(event)
	registerGTCEuMachineRecipes(event)

	removeGTCEURecipes(event)


	// Drilling fluid from all stone dusts
	generateMixerRecipe(event, ['2x #tfg:stone_dusts'], ['gtceu:lubricant 20', "#tfg:clean_water 4000"],
		[], null, Fluid.of('gtceu:drilling_fluid', 5000), 40, GTValues.VHA[GTValues.LV], 64, 'drilling_fluid')

	// #region Move MV superconductor to mid-late MV instead of post-vac freezer

	event.remove({ id: 'gtceu:shaped/mv_chemical_bath' })
	event.shaped('gtceu:mv_chemical_bath', [
		'ABC',
		'DEA',
		'FGF'
	], {
		A: 'gtceu:mv_conveyor_module',
		B: '#forge:glass',
		C: 'gtceu:copper_single_cable',
		D: 'gtceu:mv_electric_pump',
		// swap one of the tempered glass for a PE pipe to ensure they've finished the plastic part of MV
		E: 'gtceu:polyethylene_normal_fluid_pipe',
		F: '#gtceu:circuits/mv',
		G: 'gtceu:mv_machine_hull'
	}).id('tfg:shaped/mv_chemical_bath')

	event.recipes.gtceu.chemical_bath('tfg:magnesium_diboride_cool_down_distilled_water')
		.itemInputs('gtceu:hot_magnesium_diboride_ingot')
		.inputFluids(Fluid.of('gtceu:distilled_water', 100))
		.itemOutputs('gtceu:magnesium_diboride_ingot')
		.duration(250)
		.EUt(GTValues.VA[GTValues.MV])

	event.recipes.gtceu.chemical_bath('tfg:magnesium_diboride_cool_down')
		.itemInputs('gtceu:hot_magnesium_diboride_ingot')
		.inputFluids(Fluid.of('minecraft:water', 100))
		.itemOutputs('gtceu:magnesium_diboride_ingot')
		.duration(400)
		.EUt(GTValues.VA[GTValues.MV])

	// Move EV to after Uranium Reactor

	event.remove({ id: 'gtceu:mixer/uranium_triplatinum' })
	event.remove({ id: 'greate:mixing/integration/gtceu/mixer/uranium_triplatinum' })
	event.recipes.gtceu.mixer('tfg:uranium_triplatinum')
		.itemInputs(Item.of('gtceu:uranium_dust', 1), Item.of('gtceu:platinum_dust', 3))
		.inputFluids(Fluid.of('gtceu:radon', 10))
		.itemOutputs(Item.of('gtceu:uranium_triplatinum_dust', 4))
		.duration(20*10)
		.EUt(GTValues.VA[GTValues.EV])
		.circuit(4)

	event.remove({ id: 'gtceu:alloy_blast_smelter/uranium_triplatinum' })
	event.remove({ id: 'gtceu:alloy_blast_smelter/uranium_triplatinum_gas' })

	event.recipes.gtceu.alloy_blast_smelter('tfg:uranium_triplatinum')
		.itemInputs(Item.of('gtceu:uranium_dust', 1), Item.of('gtceu:platinum_dust', 3))
		.inputFluids(Fluid.of('gtceu:radon', 10))
		.outputFluids(Fluid.of('gtceu:molten_uranium_triplatinum', 576))
		.duration(20*150)
		.blastFurnaceTemp(4400)
		.EUt(GTValues.VA[GTValues.EV])
		.circuit(2)

	event.recipes.gtceu.alloy_blast_smelter('tfg:uranium_triplatinum_gas')
		.itemInputs(Item.of('gtceu:uranium_dust', 1), Item.of('gtceu:platinum_dust', 3))
		.inputFluids(Fluid.of('gtceu:helium', 400), Fluid.of('gtceu:radon', 10))
		.outputFluids(Fluid.of('gtceu:molten_uranium_triplatinum', 576))
		.duration(20*100.5)
		.blastFurnaceTemp(4400)
		.EUt(GTValues.VA[GTValues.EV])
		.circuit(12)

	// Move Superconductor to EV and make them cheap

	event.remove({ id: 'gtceu:assembler/laser_cable' })
	event.recipes.gtceu.assembler('tfg:laser_cable')
		.itemInputs(Item.of('gtceu:laminated_glass', 1), Item.of('2x #forge:foils/ostrum_iodide', 2))
		.itemOutputs(Item.of('gtceu:normal_laser_pipe', 16))
		.inputFluids(Fluid.of('gtceu:polytetrafluoroethylene', 144))
		.duration(20*5)
		.EUt(GTValues.VA[GTValues.EV])
		.cleanroom(CleanroomType.CLEANROOM)

	TFGHelpers.registerMaterialInfo('gtceu:normal_laser_pipe', [GTMaterials.Air, 1])
	event.remove({ id: 'gtceu:arc_furnace/arc_normal_laser_pipe' })
	removeMaceratorRecipe(event, 'macerate_normal_laser_pipe')

	// #endregion

	//#region Machine covers

	event.remove({ id: 'gtceu:shaped/cover_fluid_voiding' })
	event.remove({ id: 'gtceu:assembler/cover_fluid_voiding' })
	event.shapeless('gtceu:fluid_voiding_cover', ['gtceu:fluid_detector_cover', 'gtceu:bronze_normal_fluid_pipe'])
		.id('tfg:shapeless/cover_fluid_voiding')

	event.remove({ id: 'gtceu:shaped/cover_item_voiding' })
	event.remove({ id: 'gtceu:assembler/cover_item_voiding' })
	event.shapeless('gtceu:item_voiding_cover', ['gtceu:item_detector_cover', 'gtceu:brass_normal_item_pipe'])
		.id('tfg:shapeless/cover_item_voiding')
	event.shapeless('gtceu:item_voiding_cover', ['gtceu:item_detector_cover', 'ae2:ender_dust'])
		.id('tfg:shapeless/cover_item_voiding_2')
	TFGHelpers.registerMaterialInfo('gtceu:item_voiding_cover', [GTMaterials.Iron, 1, GTMaterials.Steel, 1, GTMaterials.Gold, 1])

	event.remove({ id: 'gtceu:assembler/cover_fluid_voiding_advanced' })
	event.shapeless('gtceu:advanced_fluid_voiding_cover', ['gtceu:fluid_voiding_cover', '#gtceu:circuits/mv'])
		.id('tfg:shapeless/cover_fluid_voiding_advanced')

	event.remove({ id: 'gtceu:assembler/cover_item_voiding_advanced' })
	event.shapeless('gtceu:advanced_item_voiding_cover', ['gtceu:item_voiding_cover', '#gtceu:circuits/mv'])
		.id('tfg:shapeless/cover_item_voiding_advanced')

	event.remove({ id: 'gtceu:assembler/cover_advanced_energy_detector' })
	event.shapeless('gtceu:advanced_energy_detector_cover', ['gtceu:energy_detector_cover', 'gtceu:hv_sensor'])
		.id('tfg:shapeless/advanced_energy_detector_cover')

	event.remove({ id: 'gtceu:assembler/cover_advanced_fluid_detector' })
	event.shapeless('gtceu:advanced_fluid_detector_cover', ['gtceu:fluid_detector_cover', 'gtceu:hv_sensor'])
		.id('tfg:shapeless/advanced_fluid_detector_cover')

	event.remove({ id: 'gtceu:assembler/cover_advanced_item_detector' })
	event.shapeless('gtceu:advanced_item_detector_cover', ['gtceu:item_detector_cover', 'gtceu:hv_sensor'])
		.id('tfg:shapeless/advanced_item_detector_cover')

	event.remove({ id: 'gtceu:assembler/cover_machine_controller' })
	event.recipes.gtceu.assembler('gtceu:assembler/cover_machine_controller')
		.itemInputs('minecraft:lever', '#forge:plates/iron')
		.itemOutputs('gtceu:machine_controller_cover')
		.duration(100)
		.EUt(16)
	event.shaped('gtceu:machine_controller_cover', [
		' H ',
		'LP ',
		' S '
	], {
		H: '#forge:tools/hammers',
		S: '#forge:tools/screwdrivers',
		L: 'minecraft:lever',
		P: '#forge:plates/iron'
	})
		.id('tfg:shaped/cover_machine_controller')

	event.remove({ id: 'gtceu:assembler/cover_energy_detector' })
	event.recipes.gtceu.assembler('gtceu:assembler/cover_energy_detector')
		.itemInputs('4x gtceu:copper_single_cable', '#gtceu:circuits/lv', '#forge:plates/iron')
		.itemOutputs('gtceu:energy_detector_cover')
		.duration(100)
		.EUt(16)
	event.shaped('gtceu:energy_detector_cover', [
		'CHC',
		'LP ',
		'CSC'
	], {
		H: '#forge:tools/hammers',
		S: '#forge:tools/screwdrivers',
		C: 'gtceu:copper_single_cable',
		L: '#gtceu:circuits/lv',
		P: '#forge:plates/iron'
	})
		.id('tfg:shaped/cover_energy_detector')

	event.remove({ id: 'gtceu:assembler/cover_activity_detector' })
	event.recipes.gtceu.assembler('gtceu:assembler/cover_activity_detector')
		.itemInputs('minecraft:redstone_torch', '#forge:plates/iron')
		.itemOutputs('gtceu:activity_detector_cover')
		.duration(100)
		.EUt(16)
	event.shaped('gtceu:activity_detector_cover', [
		' H ',
		'TP ',
		' S '
	], {
		H: '#forge:tools/hammers',
		S: '#forge:tools/screwdrivers',
		T: 'minecraft:redstone_torch',
		P: '#forge:plates/iron'
	})
		.id('tfg:shaped/cover_activity_detector')

	event.remove({ id: 'gtceu:assembler/cover_fluid_detector' })
	event.recipes.gtceu.assembler('gtceu:assembler/cover_fluid_detector')
		.itemInputs('minecraft:heavy_weighted_pressure_plate', '#forge:plates/iron')
		.itemOutputs('gtceu:fluid_detector_cover')
		.duration(100)
		.EUt(16)
	event.shaped('gtceu:fluid_detector_cover', [
		' H ',
		'WP ',
		' S '
	], {
		H: '#forge:tools/hammers',
		S: '#forge:tools/screwdrivers',
		W: 'minecraft:heavy_weighted_pressure_plate',
		P: '#forge:plates/iron'
	})
		.id('tfg:shaped/cover_fluid_detector')

	event.remove({ id: 'gtceu:assembler/cover_item_detector' })
	event.recipes.gtceu.assembler('gtceu:assembler/cover_item_detector')
		.itemInputs('minecraft:light_weighted_pressure_plate', '#forge:plates/iron')
		.itemOutputs('gtceu:item_detector_cover')
		.duration(100)
		.EUt(16)
	event.shaped('gtceu:item_detector_cover', [
		' H ',
		'WP ',
		' S '
	], {
		H: '#forge:tools/hammers',
		S: '#forge:tools/screwdrivers',
		W: 'minecraft:light_weighted_pressure_plate',
		P: '#forge:plates/iron'
	})
		.id('tfg:shaped/cover_item_detector')

	event.remove({ id: 'gtceu:assembler/cover_maintenance_detector' })
	event.recipes.gtceu.assembler('gtceu:assembler/cover_maintenance_detector')
		.itemInputs('gtceu:lv_emitter', '#forge:plates/steel')
		.itemOutputs('gtceu:maintenance_detector_cover')
		.duration(100)
		.EUt(16)
	event.shaped('gtceu:maintenance_detector_cover', [
		' H ',
		'EP ',
		' S '
	], {
		H: '#forge:tools/hammers',
		S: '#forge:tools/screwdrivers',
		E: 'gtceu:lv_emitter',
		P: '#forge:plates/steel'
	})
		.id('tfg:shaped/cover_maintenance_detector')

	event.remove({ id: 'gtceu:assembler/cover_storage' })
	event.recipes.gtceu.assembler('gtceu:assembler/cover_storage')
		.itemInputs('#forge:chests/wooden', 'gtceu:lv_electric_piston', '#forge:plates/iron')
		.itemOutputs('gtceu:storage_cover')
		.duration(100)
		.EUt(16)
	event.shaped('gtceu:storage_cover', [
		' H ',
		'PCI',
		' S '
	], {
		H: '#forge:tools/hammers',
		S: '#forge:tools/screwdrivers',
		P: 'gtceu:lv_electric_piston',
		C: '#forge:chests/wooden',
		I: '#forge:plates/iron'
	})
		.id('tfg:shaped/cover_storage')

	event.remove({ id: 'gtceu:assembler/wireless_transmitter_cover' })
	event.recipes.gtceu.assembler('gtceu:assembler/wireless_transmitter_cover')
		.itemInputs('#forge:plates/ender_pearl', '#forge:foils/annealed_copper', 'gtceu:mv_emitter', '#forge:fine_wires/platinum')
		.itemOutputs('gtceu:wireless_transmitter_cover')
		.duration(1000)
		.EUt(32)
	event.shaped('gtceu:wireless_transmitter_cover', [
		'WH ',
		'EMF',
		' S '
	], {
		H: '#forge:tools/hammers',
		S: '#forge:tools/screwdrivers',
		W: '#forge:fine_wires/platinum',
		E: '#forge:plates/ender_pearl',
		M: 'gtceu:mv_emitter',
		F: '#forge:foils/annealed_copper'
	})
		.id('tfg:shaped/wireless_transmitter_cover')

	event.remove({ id: 'gtceu:assembler/cover_ender_redstone_link' })
	event.recipes.gtceu.assembler('gtceu:assembler/cover_ender_redstone_link')
		.itemInputs('4x #forge:plates/ender_pearl', 'gtceu:mv_sensor', 'gtceu:mv_emitter', '#gtceu:circuits/mv')
		.itemOutputs('gtceu:ender_redstone_link_cover')
		.duration(320)
		.EUt(32)
	event.shaped('gtceu:ender_redstone_link_cover', [
		'EHE',
		'NLM',
		'ESE'
	], {
		H: '#forge:tools/hammers',
		S: '#forge:tools/screwdrivers',
		E: '#forge:plates/ender_pearl',
		N: 'gtceu:mv_sensor',
		L: '#gtceu:circuits/mv',
		M: 'gtceu:mv_emitter'
	})
		.id('tfg:shaped/cover_ender_redstone_link')

	event.remove({ id: 'gtceu:assembler/cover_advanced_activity_cover' })
	event.recipes.gtceu.assembler('gtceu:assembler/cover_advanced_activity_cover')
		.itemInputs('4x #forge:fine_wires/gold', '#gtceu:circuits/hv', '#forge:plates/aluminium')
		.itemOutputs('gtceu:advanced_activity_detector_cover')
		.duration(100)
		.EUt(16)
	event.shaped('gtceu:advanced_activity_detector_cover', [
		'GHG',
		'LP ',
		'GSG'
	], {
		H: '#forge:tools/hammers',
		S: '#forge:tools/screwdrivers',
		G: '#forge:fine_wires/gold',
		P: '#forge:plates/aluminium',
		L: '#gtceu:circuits/hv'
	})
		.id('tfg:shaped/cover_advanced_activity_detector')

	event.remove({ id: 'gtceu:assembler/cover_shutter' })
	event.recipes.gtceu.assembler('gtceu:assembler/cover_shutter')
		.itemInputs('#minecraft:doors', '2x #forge:plates/iron')
		.itemOutputs('2x gtceu:shutter_module_cover')
		.duration(100)
		.EUt(16)

	event.shaped('2x gtceu:shutter_module_cover', [
		' H ',
		'LP ',
		' S '
	], {
		H: '#forge:tools/hammers',
		S: '#forge:tools/screwdrivers',
		L: '#minecraft:doors',
		P: '#forge:plates/iron'
	})
		.id('tfg:shaped/cover_shutter_module')

	event.shaped('gtceu:computer_monitor_cover', [
		'FHF',
		'LPC',
		'FSF'
	], {
		H: '#forge:tools/hammers',
		S: '#forge:tools/screwdrivers',
		F: '#forge:foils/aluminium',
		C: '#forge:fine_wires/copper',
		L: '#gtceu:circuits/lv',
		P: '#forge:plates/glass'
	})
		.id('tfg:shaped/cover_screen')

	//#endregion


	event.replaceInput({ id: 'gtceu:shaped/nightvision_goggles' }, 'gtceu:glass_lens', 'tfc:lens')
	event.replaceInput({ id: 'gtceu:shaped/nightvision_goggles' }, 'gtceu:lv_sodium_battery', '#gtceu:batteries/lv')

	event.replaceInput({ id: 'gtceu:shaped/note_block' }, 'minecraft:iron_bars', '#tfg:metal_bars')
	event.replaceInput({ id: 'gtceu:shaped/note_block' }, 'gtceu:wood_plate', '#tfc:lumber')

	event.replaceInput({ mod: 'gtceu' }, 'minecraft:sugar', '#tfg:sugars')
	event.replaceInput({ mod: 'gtceu' }, 'minecraft:string', '#forge:string')

	event.replaceInput({ id: 'gtceu:shaped/blacklight' }, 'gtceu:tungsten_carbide_screw', '#tfg:components/uv_leds')


	// Fix Snow in Compressor

	event.remove({ id: 'gtceu:compressor/snowballs_to_snow' })
	event.recipes.gtceu.compressor('gtceu:compressor/snowballs_to_snow_fixed')
		.itemInputs('8x minecraft:snowball')
		.itemOutputs('minecraft:snow_block')
		.duration(20 * 10)
		.EUt(2)

	// Tape
	event.shaped('gtceu:basic_tape', [
		' A ',
		'ABA',
		' A '
	], {
		A: 'minecraft:paper',
		B: 'tfc:glue'
	}).id('tfg:shaped/basic_tape_from_glue')

	event.recipes.gtceu.assembler('basic_tape_from_glue')
		.itemInputs('2x minecraft:paper', 'tfc:glue')
		.itemOutputs('2x gtceu:basic_tape')
		.duration(100)
		.EUt(GTValues.VA[GTValues.ULV])


	// GT Facades
	event.remove({ id: 'gtceu:crafting/facade_cover' })

	event.shapeless(Item.of('gtceu:facade_cover', 8, '{Facade: {Count:1b,id:"minecraft:stone"}}'), ['3x #forge:plates/iron', "#tfg:whitelisted/facades"])
		.modifyResult((craftingGrid, result) => {
			let blockID = craftingGrid.find(Ingredient.of("#tfg:whitelisted/facades")).id

			let facadeNBT = `{Facade: {Count:1b,id:'${blockID}'}}`
			result.nbt = facadeNBT
			return result;
		}).id('gtceu:facade_cover');

	event.shapeless(Item.of('gtceu:facade_cover', 32, '{Facade: {Count:1b,id:"minecraft:stone"}}'), ['3x #forge:plates/titanium', "#tfg:whitelisted/facades"])
		.modifyResult((craftingGrid, result) => {
			let blockID = craftingGrid.find(Ingredient.of("#tfg:whitelisted/facades")).id

			let facadeNBT = `{Facade: {Count:1b,id:'${blockID}'}}`
			result.nbt = facadeNBT
			return result;
		}).id('gtceu:facade_cover32');

	event.shapeless(Item.of('gtceu:facade_cover', 8, '{Facade: {Count:1b,id:"minecraft:stone"}}'), ['4x gtceu:facade_cover', "#tfg:whitelisted/facades", '4x gtceu:facade_cover'])
		.modifyResult((craftingGrid, result) => {
			let blockID = craftingGrid.find(Ingredient.of("#tfg:whitelisted/facades")).id

			let facadeNBT = `{Facade: {Count:1b,id:'${blockID}'}}`
			result.nbt = facadeNBT
			return result;
		}).id('gtceu:facade_cover_recycle');

	// Diamond gear
	event.recipes.gtceu.laser_engraver('tfg:diamond_gear')
		.itemInputs('4x #forge:plates/diamond')
		.itemOutputs('#forge:gears/diamond')
		.notConsumable('gtceu:glass_lens')
		.duration(200)
		.EUt(GTValues.VA[GTValues.MV])

	//#region Multiblock Tanks

	event.recipes.gtceu.assembler('tfg:assembler/wood_wall')
		.itemInputs('4x #forge:treated_wood', ChemicalHelper.get(TagPrefix.plate, GTMaterials.Copper, 1))
		.itemOutputs('gtceu:wood_wall')
		.circuit(4)
		.duration(100)
		.EUt(GTValues.VA[GTValues.ULV])

	event.recipes.gtceu.assembler('tfg:assembler/wooden_multiblock_tank')
		.itemInputs('gtceu:wood_wall', ChemicalHelper.get(TagPrefix.ring, GTMaterials.Copper, 2))
		.itemOutputs('gtceu:wooden_multiblock_tank')
		.circuit(4)
		.duration(200)
		.EUt(GTValues.VA[GTValues.ULV])

	event.recipes.gtceu.assembler('tfg:assembler/wooden_tank_valve')
		.itemInputs('gtceu:wood_wall', ChemicalHelper.get(TagPrefix.ring, GTMaterials.Copper, 1), ChemicalHelper.get(TagPrefix.rotor, GTMaterials.Copper, 1))
		.itemOutputs('gtceu:wooden_tank_valve')
		.duration(200)
		.EUt(GTValues.VA[GTValues.ULV])

	event.recipes.gtceu.assembler('tfg:assembler/steel_multiblock_tank')
		.itemInputs('gtceu:solid_machine_casing', ChemicalHelper.get(TagPrefix.ring, GTMaterials.Steel, 2))
		.itemOutputs('gtceu:steel_multiblock_tank')
		.circuit(4)
		.duration(200)
		.EUt(GTValues.VA[GTValues.ULV])

	event.recipes.gtceu.assembler('tfg:assembler/steel_tank_valve')
		.itemInputs('gtceu:solid_machine_casing', ChemicalHelper.get(TagPrefix.ring, GTMaterials.Steel, 1), ChemicalHelper.get(TagPrefix.rotor, GTMaterials.Steel, 1))
		.itemOutputs('gtceu:steel_tank_valve')
		.duration(200)
		.EUt(GTValues.VA[GTValues.ULV])

	//#endregion

	//#region Circuit Fixes

	global.ADD_CIRCUIT.forEach(item => {
		addCircuitToRecipe(event, item.recipeId, item.circuitNumber)
	})

	//#endregion

	// Matches

	event.shapeless('4x gtceu:matches', ['#forge:dusts/phosphorus', 'tfc:glue', '4x #forge:bolts/wood'])
		.id('tfg:shapeless/phosphorus_matches')

	event.shapeless('4x gtceu:matches', ['#forge:dusts/tricalcium_phosphate', 'tfc:glue', '4x #forge:bolts/wood'])
		.id('tfg:shapeless/tricalcium_phosphate_matches')

	event.shapeless(Item.of('gtceu:matchbox', '{usesLeft:8}'), ['minecraft:paper', '8x gtceu:matches'])
		.id('tfg:shapeless/matchbox')

	event.recipes.gtceu.implosion_compressor('tfg:dense_lead_plate')
		.itemInputs('16x #forge:ingots/lead', '16x #forge:ingots/lead', '6x #forge:ingots/lead')
		.itemInputs('gtceu:industrial_tnt')
		.itemOutputs('4x #forge:dense_plates/lead')
		.duration(20 * 1)
		.EUt(GTValues.VA[GTValues.LV])
	
	// Remove Plutonium from centrifuging Uranium dust
	
	event.remove({ id: 'gtceu:centrifuge/uranium_238_separation' })
	
	event.recipes.gtceu.centrifuge('tfg:uranium_238_separation')
		.itemInputs('#forge:dusts/uranium')
		.chancedOutput('#forge:tiny_dusts/uranium_235', 2300, 0)
		.duration(20*40)
		.EUt(GTValues.VA[GTValues.HV])
	
	// Change the Large Centrifugal Unit to be craftable at EV

	event.remove({ id: 'gtceu:shaped/large_centrifuge' })

	event.shaped('gtceu:large_centrifuge', [
		'EFE',
		'ADA',
		'BCB'
	], {
		A: '#gtceu:circuits/ev',
		B: 'gtceu:ev_electric_motor',
		C: 'gtceu:aluminium_single_cable',
		D: 'gtceu:ev_centrifuge',
		E: 'gtceu:molybdenum_disilicide_spring',
		F: 'gtceu:stainless_steel_huge_fluid_pipe'
	}).id('tfg:shaped/large_centrifuge')

	// ME Pattern Buffer
	event.remove({ id: 'gtceu:assembly_line/me_pattern_buffer_proxy' })
	event.recipes.gtceu.me_assembler('tfg:me_pattern_buffer_proxy')
		.itemInputs(
			'gtceu:luv_machine_hull',
			'2x gtceu:luv_sensor',
			'#gtceu:circuits/luv',
			'gtceu:fusion_glass',
			'2x ae2:quantum_ring',
			'64x gtceu:fine_europium_wire',
			'16x megacells:accumulation_processor')
		.inputFluids(Fluid.of('gtceu:lubricant', 500))
		.inputFluids(Fluid.of('tfg:cryogenized_fluix', 144 * 4))
		.stationResearch(b => b.researchStack(Item.of('gtceu:me_pattern_buffer')).EUt(GTValues.VA[GTValues.LuV]).CWUt(32))
		.itemOutputs('gtceu:me_pattern_buffer_proxy')
		.duration(30 * 20)
		.EUt(GTValues.VA[GTValues.LuV])
		.circuit(9)

	// Redo Recipe
	event.replaceInput({ id: 'gtceu:assembly_line/me_pattern_buffer' }, 'ae2:pattern_provider', '3x expatternprovider:ex_pattern_provider')
	event.replaceInput({ id: 'gtceu:assembly_line/me_pattern_buffer' }, 'ae2:interface', '3x expatternprovider:oversize_interface')


	// Modify Rotor Holder to require an Assembler

	//event.remove({ id: 'gtceu:shaped/rotor_holder_hv' }) Keep it craftable before the Assembler
	event.remove({ id: 'gtceu:shaped/rotor_holder_ev' })
	event.remove({ id: 'gtceu:shaped/rotor_holder_iv' })
	event.remove({ id: 'gtceu:shaped/rotor_holder_luv' })
	event.remove({ id: 'gtceu:shaped/rotor_holder_zpm' })
	event.remove({ id: 'gtceu:shaped/rotor_holder_uv' })

	event.recipes.gtceu.assembler('tfg:rotor_holder_hv')
		.itemInputs('4x #forge:gears/black_steel', '4x #forge:small_gears/stainless_steel', 'gtceu:hv_machine_hull')
		.itemOutputs('gtceu:hv_rotor_holder')
		.duration(20 * 6)
		.EUt(GTValues.VA[GTValues.HV])

	event.recipes.gtceu.assembler('tfg:rotor_holder_ev')
		.itemInputs('4x #forge:gears/ultimet', '4x #forge:small_gears/titanium', 'gtceu:ev_machine_hull')
		.itemOutputs('gtceu:ev_rotor_holder')
		.duration(20 * 6)
		.EUt(GTValues.VA[GTValues.EV])

	event.recipes.gtceu.assembler('tfg:rotor_holder_iv')
		.itemInputs('4x #forge:gears/hssg', '4x #forge:small_gears/tungsten_steel', 'gtceu:iv_machine_hull')
		.itemOutputs('gtceu:iv_rotor_holder')
		.duration(20 * 6)
		.EUt(GTValues.VA[GTValues.IV])

	event.recipes.gtceu.assembler('tfg:rotor_holder_luv')
		.itemInputs('4x #forge:gears/ruthenium', '4x #forge:small_gears/rhodium_plated_palladium', 'gtceu:luv_machine_hull')
		.itemOutputs('gtceu:luv_rotor_holder')
		.duration(20 * 6)
		.EUt(GTValues.VA[GTValues.LuV])

	event.recipes.gtceu.assembler('tfg:rotor_holder_zpm')
		.itemInputs('4x #forge:gears/trinium', '4x #forge:small_gears/naquadah_alloy', 'gtceu:zpm_machine_hull')
		.itemOutputs('gtceu:zpm_rotor_holder')
		.duration(20 * 6)
		.EUt(GTValues.VA[GTValues.ZPM])

	event.recipes.gtceu.assembler('tfg:rotor_holder_uv')
		.itemInputs('4x #forge:gears/tritanium', '4x #forge:small_gears/darmstadtium', 'gtceu:uv_machine_hull')
		.itemOutputs('gtceu:uv_rotor_holder')
		.duration(20 * 6)
		.EUt(GTValues.VA[GTValues.UV])


	event.replaceInput({ output: 'gtceu:nano_saber' }, 'gtceu:ruridit_plate', '#forge:plates/ostrum_iodide')

	// Intentionally long to encourage reuse instead of mindlessly creating and distilling
	event.recipes.gtceu.mixer('tfg:diluted_hcl_acid')
		.inputFluids(Fluid.of('gtceu:hydrochloric_acid', 1000), Fluid.of('minecraft:water'))
		.outputFluids(Fluid.of('gtceu:diluted_hydrochloric_acid', 2000))
		.duration(30 * 20)
		.EUt(GTValues.VA[GTValues.LV])

	event.recipes.gtceu.mixer('tfg:diluted_sulf_acid')
		.inputFluids(Fluid.of('gtceu:sulfuric_acid', 2000), Fluid.of('minecraft:water'))
		.outputFluids(Fluid.of('gtceu:diluted_sulfuric_acid', 3000))
		.duration(30 * 20)
		.EUt(GTValues.VA[GTValues.LV])

	// Pills
	event.remove({ id: 'gtceu:canner/pack_paracetamol' })
	event.remove({ id: 'gtceu:canner/pack_rad_away' })

	event.recipes.gtceu.forming_press('tfg:pack_rad_away')
		.itemInputs('16x #forge:dusts/rad_away')
		.notConsumable('gtceu:pill_casting_mold')
		.itemOutputs('tfg:rad_away_pill')
		.duration(3 * 20)
		.EUt(GTValues.VA[GTValues.LV])

	event.recipes.gtceu.forming_press('gtceu:pack_paracetamol')
		.itemInputs('16x #forge:dusts/paracetamol')
		.notConsumable('gtceu:pill_casting_mold')
		.itemOutputs('tfg:paracetamol_pill')
		.duration(3 * 20)
		.EUt(GTValues.VA[GTValues.LV])

	// Glass lens
	event.recipes.gtceu.lathe('tfg:gt_glass_lens')
		.itemInputs('#forge:plates/glass')
		.itemOutputs('#forge:lenses/glass', '#forge:small_dusts/glass')
		.duration(60 * 20)
		.EUt(GTValues.VA[GTValues.MV])

	// Magnetic iron
	event.shapeless('gtceu:magnetic_iron_ingot', ['#forge:ingots/iron', '8x minecraft:redstone'])
	event.shapeless('gtceu:magnetic_iron_plate', ['#forge:plates/iron', '8x minecraft:redstone'])
	event.shapeless('gtceu:magnetic_iron_bolt', ['#forge:bolts/iron', '2x minecraft:redstone'])

	// Reverting
	event.smelting('minecraft:iron_ingot', '#forge:ingots/wrought_iron')
		.id('tfg:revert_wrought_iron_ingot')
	event.smelting('minecraft:copper_ingot', '#forge:ingots/annealed_copper')
		.id('tfg:revert_annealed_copper_ingot')

	// Heavy Oil at LV

	event.remove({ id: 'gtceu:distillery/distill_heavy_oil_to_sulfuric_heavy_fuel' })

	event.recipes.gtceu.distillery('tfg:sulfuric_heavy_fuel')
		.inputFluids(Fluid.of('gtceu:oil_heavy', 50))
		.outputFluids(Fluid.of('gtceu:sulfuric_heavy_fuel', 125))
		.duration(20*2)
		.EUt(GTValues.VA[GTValues.LV])
		.circuit(1)

	// Increase casing costs

	event.replaceInput({ id: 'gtceu:shaped/casing_steel_pipe' }, '#forge:normal_fluid_pipes/steel', '#forge:huge_fluid_pipes/steel')
	event.replaceInput({ id: 'gtceu:shaped/casing_steel_pipe' }, '#forge:plates/steel', '#forge:double_plates/steel')

	// Modify HV Dynamo Hatch to be craftable before Cleanroom

	event.recipes.gtceu.assembler('gtceu:voltage_coil_hv')
		.itemInputs('#forge:rods/magnetic_steel', '16x #forge:fine_wires/black_steel')
		.itemOutputs('gtceu:hv_voltage_coil')
		.circuit(1)
		.duration(20*20)
		.EUt(GTValues.VA[GTValues.MV])

	event.recipes.gtceu.assembler('gtceu:dynamo_hatch_hv')
		.itemInputs('gtceu:hv_machine_hull', '2x #forge:springs/gold', '2x gtceu:ulpic_chip', 'gtceu:hv_voltage_coil')
		.inputFluids('gtceu:sodium_potassium 1000')
		.itemOutputs('gtceu:hv_energy_output_hatch')
		.duration(20*20)
		.EUt(GTValues.VA[GTValues.MV])

	// Change Rene-41 Rotor to be craftable at MV

	// modifyRecipe doesn't work for turbine blades
	event.recipes.gtceu.assembler('tfg:assemble_rene_41_turbine_blade')
		.itemInputs('8x #forge:turbine_blades/rene_41', '#forge:rods/long/magnalium')
		.itemOutputs(Item.of('gtceu:turbine_rotor', '{GT.PartStats:{Material:"tfg:rene_41"}}'))
		.duration(10*20)
		.EUt(GTValues.VA[GTValues.MV])

	event.remove({ id: 'gtceu:assembler/assemble_vanadium_turbine_blade' })
	event.recipes.gtceu.assembler('tfg:assemble_vanadium_turbine_blade')
		.itemInputs('8x #forge:turbine_blades/vanadium', '#forge:rods/long/magnalium')
		.itemOutputs(Item.of('gtceu:turbine_rotor', '{GT.PartStats:{Material:"gtceu:vanadium"}}'))
		.duration(10*20)
		.EUt(GTValues.VA[GTValues.MV])

	// Change Red Alloy in the ABS to match

	global.modifyRecipe(event, "gtceu:alloy_blast_smelter/red_alloy", {
        newId: "tfg:red_alloy",
        fluidOutputs: { "gtceu:red_alloy": 720 }
	});

	// Change Butraldehyde to be craftable at MV

	event.remove({ id: 'gtceu:large_chemical_reactor/butraldehyde' })
	global.modifyRecipe(event, "gtceu:chemical_reactor/butraldehyde", {
        newId: "tfg:butraldehyde",
        duration: 20 * 30,
        eut: GTValues.VA[GTValues.MV],
		circuit: 5

    })

	// Change Cracker to require Cleanroom

	event.replaceInput({ id: 'gtceu:shaped/cracking_unit' }, '#gtceu:circuits/hv', '#gtceu:circuits/ev')

  // Allow alternate rubbers for hazmat pieces

  const HAZMAT_PIECES_TO_REPLACE = [
    "chestpiece",
    "leggings",
    "boots"
  ]
  HAZMAT_PIECES_TO_REPLACE.forEach(piece => {
    event.replaceInput({ id: `gtceu:assembler/hazmat_${piece}` },
      '#forge:plates/rubber', '#tfg:rubber_plates');
  })

  	// Buff Bauxite Line

	global.modifyRecipe(event, "gtceu:mixer/bauxite_slurry_from_washed_bauxite", {
        newId: "tfg:bauxite_slurry_from_washed_bauxite",
        itemInputs: { "forge:purified_ores/bauxite": 24 },
    	fluidReplacements: { "forge:water": "minecraft:water" }
    })

	global.modifyRecipe(event, "gtceu:mixer/bauxite_slurry_from_crushed_bauxite", {
        newId: "tfg:bauxite_slurry_from_crushed_bauxite",
        itemInputs: { "forge:crushed_ores/bauxite": 24 },
    	fluidReplacements: { "forge:water": "minecraft:water" }
    })

	event.remove({ id: 'gtceu:electromagnetic_separator/bauxite_slag_separation' })

	event.recipes.gtceu.electromagnetic_separator('tfg:bauxite_slag_separation')
		.itemInputs(Item.of('gtceu:bauxite_slag_dust', 1))
		.itemOutputs(Item.of('gtceu:salt_dust', 1))
		.chancedOutput(Item.of('gtceu:chromium_dust', 1), 7500, 0)
		.chancedOutput(Item.of('gtceu:neodymium_dust', 1), 2000, 0)
		.duration(2.5*20)
		.EUt(GTValues.VA[GTValues.MV])

	//Buff treated wood stick output for lathe

	event.replaceOutput({id: 'gtceu:lathe/treated_wood_sticks'}, 'gtceu:treated_wood_rod', '8x gtceu:treated_wood_rod')

	// Add some more gem plates to filters
	event.shaped('gtceu:item_filter', [
		'AAA',
		'ABA',
		'AAA'
	], {
		A: '#forge:foils/zinc',
		B: '#forge:plates/opal'
	}).id('tfg:shaped/item_filter_opal')

	event.shaped('gtceu:item_filter', [
		'AAA',
		'ABA',
		'AAA'
	], {
		A: '#forge:foils/zinc',
		B: '#forge:plates/nether_quartz'
	}).id('tfg:shaped/item_filter_nether_quartz')

	event.shaped('gtceu:item_filter', [
		'AAA',
		'ABA',
		'AAA'
	], {
		A: '#forge:foils/zinc',
		B: '#forge:plates/quartzite'
	}).id('tfg:shaped/item_filter_quartzite')

	event.shaped('gtceu:fluid_filter', [
		'AAA',
		'ABA',
		'AAA'
	], {
		A: '#forge:foils/zinc',
		B: '#forge:plates/sapphire'
	}).id('tfg:shaped/fluid_filter_sapphire')

	event.shaped('gtceu:fluid_filter', [
		'AAA',
		'ABA',
		'AAA'
	], {
		A: '#forge:foils/zinc',
		B: '#forge:plates/blue_topaz'
	}).id('tfg:shaped/fluid_filter_blue_topaz')

	event.shaped('gtceu:fluid_filter', [
		'AAA',
		'ABA',
		'AAA'
	], {
		A: '#forge:foils/zinc',
		B: '#forge:plates/apatite'
	}).id('tfg:shaped/fluid_filter_apatite')

	event.shaped('gtceu:item_tag_filter', [
		'AAA',
		'ABA',
		'AAA'
	], {
		A: '#forge:foils/zinc',
		B: '#forge:plates/green_sapphire'
	}).id('tfg:shaped/item_tag_filter_green_sapphire')

	event.shaped('gtceu:item_tag_filter', [
		'AAA',
		'ABA',
		'AAA'
	], {
		A: '#forge:foils/zinc',
		B: '#forge:plates/yellow_garnet'
	}).id('tfg:shaped/item_tag_filter_yellow_garnet')

	event.shaped('gtceu:item_smart_filter', [
		'ABA',
		'ACA',
		'ABA'
	], {
		A: '#forge:foils/zinc',
		B: '#forge:plates/red_garnet',
		C: '#gtceu:circuits/lv'
	}).id('tfg:shaped/item_smart_filter_red_garnet')

	event.shaped('gtceu:item_smart_filter', [
		'ABA',
		'ACA',
		'ABA'
	], {
		A: '#forge:foils/zinc',
		B: '#forge:plates/topaz',
		C: '#gtceu:circuits/lv'
	}).id('tfg:shaped/item_smart_filter_topaz')

	event.shaped('gtceu:fluid_tag_filter', [
		'AAA',
		'ABA',
		'AAA'
	], {
		A: '#forge:foils/zinc',
		B: '#forge:plates/rose_quartz'
	}).id('tfg:shaped/fluid_tag_filter_rose_quartz')

	event.shaped('gtceu:fluid_tag_filter', [
		'AAA',
		'ABA',
		'AAA'
	], {
		A: '#forge:foils/zinc',
		B: '#forge:plates/grossular'
	}).id('tfg:shaped/fluid_tag_filter_grossular')

	event.shaped('gtceu:fluid_tag_filter', [
		'AAA',
		'ABA',
		'AAA'
	], {
		A: '#forge:foils/zinc',
		B: '#forge:plates/spessartine'
	}).id('tfg:shaped/fluid_tag_filter_spessartine')

	// Change Basic Data Access Hatch so it doesn't require Cleanroom

	event.remove({ id: 'gtceu:assembler/basic_data_access_hatch' })
	event.recipes.gtceu.assembler('tfg:basic_data_access_hatch')
		.itemInputs(Item.of('gtceu:hv_input_bus', 1), '4x #gtceu:circuits/hv', Item.of('gtceu:cpu_chip', 8), Item.of('gtceu:ram_chip', 32), Item.of('gtceu:fine_red_alloy_wire', 16))
		.inputFluids(Fluid.of('gtceu:polyethylene', 288))
		.itemOutputs(Item.of('gtceu:basic_data_access_hatch', 1))
		.duration(20*10)
		.EUt(GTValues.VA[GTValues.HV]);

    // Make the laser hatches use lenses that can be easily automated

    ['ev', 'iv', 'luv', 'zpm', 'uv', 'uhv'].forEach(tier => {
        [256, 1024, 4096].forEach(amperage => {
            ['source', 'output', 'target'].forEach(kind => {
                event.replaceInput({ id: `gtceu:assembler/${tier}_${amperage}a_laser_${kind}_hatch` }, 'gtceu:diamond_lens', 'gtceu:glass_lens')
            })
        })
    })

	event.recipes.tfc.glassworking(
		'4x gtceu:glass_vial',
		'#tfc:glass_batches_tier_3',
		[
			'stretch',
			'stretch',
			'blow'
		]).id('tfg:glassworking/glass_vial')


	event.shaped('gtceu:empty_spray_can', [
		'A',
		'B',
		'C'
	], {
		A: '#forge:tools/screwdrivers',
		B: 'minecraft:redstone',
		C: 'gtceu:fluid_cell'
	}).id('tfg:shaped/empty_spray_can')

	// Cells
	event.recipes.tfc.anvil('gtceu:fluid_cell', '#forge:double_ingots/tin', ['hit_last', 'bend_not_last', 'bend_not_last'])
		.tier(2)
		.id('tfg:anvil/fluid_cell_tin')
		
	event.recipes.tfc.anvil('gtceu:fluid_cell', '#forge:ingots/steel', ['hit_last', 'bend_not_last', 'bend_not_last'])
		.tier(4)
		.id('tfg:anvil/fluid_cell_steel')

	event.recipes.create.sequenced_assembly('gtceu:steel_fluid_cell', 'gtceu:double_steel_plate', [
		event.recipes.create.deploying('gtceu:double_steel_plate', ['gtceu:double_steel_plate', 'gtceu:double_steel_plate']),
		event.recipes.create.deploying('gtceu:double_steel_plate', ['gtceu:double_steel_plate', '#tfg:any_bronze_ring']),
		event.recipes.create.deploying('gtceu:double_steel_plate', ['gtceu:double_steel_plate', '#tfg:any_bronze_ring']),
		event.recipes.greate.pressing('gtceu:double_steel_plate', 'gtceu:double_steel_plate')
	]).transitionalItem('gtceu:double_steel_plate')
	.loops(0)
	.id('tfg:sequenced_assembly/steel_fluid_cell');

	event.replaceInput({ id: 'gtceu:assembler/fluid_cell_large_steel' }, 'gtceu:bronze_ring', '2x #tfg:any_bronze_ring');
	TFGHelpers.registerMaterialInfo('gtceu:steel_fluid_cell', [GTMaterials.Steel, 4])

	// Change the liquid fuel jetpack from LV to ULV
	event.remove({ id: 'gtceu:shaped/fluid_jetpack' })
	event.remove({ id: 'gtceu:shapeless/fluid_jetpack_clear' })
	event.shapeless('tfg:liquid_fuel_jetpack', 'gtceu:liquid_fuel_jetpack')
	event.shapeless('tfg:liquid_fuel_jetpack', 'tfg:liquid_fuel_jetpack')

	event.shaped('tfg:liquid_fuel_jetpack', [
		'ABC',
		'DED',
		'FGF'
	], {
		A: '#forge:tools/wire_cutters',
		B: 'mts:mtsofficialpack.sparkplug',
		C: '#forge:tools/wrenches',
		D: 'gtceu:steel_fluid_cell',
		E: 'gtceu:lv_electric_pump',
		F: '#forge:rotors/lead',
		G: '#forge:small_fluid_pipes/potin'
	}).id('tfg:shaped/fluid_jetpack')

	event.shaped('tfg:liquid_fuel_jetpack', [
		'ABC',
		'DED',
		'FGF'
	], {
		A: '#forge:tools/wire_cutters',
		B: 'mts:mtsofficialpack.sparkplug',
		C: '#forge:tools/wrenches',
		D: 'gtceu:steel_fluid_cell',
		E: 'greate:steel_mechanical_pump',
		F: '#forge:rotors/lead',
		G: '#forge:small_fluid_pipes/potin'
	}).id('tfg:shaped/fluid_jetpack_greate')
}
