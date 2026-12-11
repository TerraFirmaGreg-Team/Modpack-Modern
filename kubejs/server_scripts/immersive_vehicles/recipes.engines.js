// priority: 0
"use strict";

function registerImmersiveVehiclesEnginesRecipes(event) {
	
	// LV
	event.recipes.gtceu.assembler('mts:mtsofficialpack.enginefranklin0335')
		.itemInputs('#forge:rotors/cobalt_brass', '2x mts:mtsofficialpack.sparkplug', '4x #forge:tiny_fluid_pipes/steel', 'gtceu:lv_electric_piston', '8x #forge:foils/invar', '#tfg:rubber_belts')
		.inputFluids(Fluid.of('gtceu:lubricant', 2000))
		.itemOutputs('mts:mtsofficialpack.enginefranklin0335')
		.EUt(GTValues.VHA[GTValues.LV])
		.duration(20 * 20)
		.circuit(1)
		.addMaterialInfo(true)

	event.recipes.gtceu.assembler('mts:mtsofficialpack.enginebristolmercury')
		.itemInputs('#forge:rotors/cobalt_brass', '2x mts:mtsofficialpack.sparkplug', '6x #forge:tiny_fluid_pipes/steel', 'gtceu:lv_electric_piston', '8x #forge:foils/invar', '#tfg:rubber_belts')
		.inputFluids(Fluid.of('gtceu:lubricant', 2000))
		.itemOutputs('mts:mtsofficialpack.enginebristolmercury')
		.EUt(GTValues.VHA[GTValues.LV])
		.duration(20 * 20)
		.circuit(2)
		.addMaterialInfo(true)

	event.recipes.gtceu.assembler('mts:belroftmotors.engine_tuna')
		.itemInputs('2x mts:mtsofficialpack.sparkplug', 'gtceu:lv_electric_piston', '4x #forge:foils/invar', '4x #tfg:rubber_rings', '#tfg:rubber_belts')
		.inputFluids(Fluid.of('gtceu:lubricant', 2000))
		.itemOutputs('mts:belroftmotors.engine_tuna')
		.EUt(GTValues.VHA[GTValues.LV])
		.duration(20 * 20)
		.circuit(3)
		.addMaterialInfo(true)

	event.recipes.create.mechanical_crafting('mts:belroftmotors.engine_tuna', [
		'DCD',
		'ACA',
		'CBC',
		'DED'
	], {
		A: 'mts:mtsofficialpack.sparkplug',
		B: 'gtceu:lv_electric_piston',
		C: '#forge:foils/invar',
		D: '#tfg:rubber_rings',
		E: '#tfg:rubber_belts'
	}).id('mts:mechanical_crafting/engine_tuna')

	event.recipes.gtceu.assembler('mts:belroftmotors.engine_mahogany')
		.itemInputs('2x mts:mtsofficialpack.sparkplug', 'gtceu:lv_electric_piston', '8x #forge:foils/invar', '8x #tfg:rubber_rings', '#tfg:rubber_belts')
		.inputFluids(Fluid.of('gtceu:lubricant', 2000))
		.itemOutputs('mts:belroftmotors.engine_mahogany')
		.EUt(GTValues.VHA[GTValues.LV])
		.duration(20 * 20)
		.circuit(4)
		.addMaterialInfo(true)

	event.recipes.gtceu.assembler('mts:mtsofficialpack.enginequad')
		.itemInputs('2x mts:mtsofficialpack.sparkplug', 'gtceu:lv_electric_piston', '8x #forge:foils/invar', '8x #tfg:rubber_rings', '#tfg:rubber_plates')
		.inputFluids(Fluid.of('gtceu:lubricant', 2000))
		.itemOutputs('mts:mtsofficialpack.enginequad')
		.EUt(GTValues.VHA[GTValues.LV])
		.duration(20 * 20)
		.circuit(5)
		.addMaterialInfo(true)

	event.recipes.gtceu.assembler('mts:belroftmotors.bee_i3_engine')
		.itemInputs('2x mts:mtsofficialpack.sparkplug', 'gtceu:lv_electric_piston', '8x #forge:foils/invar', '8x #tfg:rubber_rings', '#tfg:rubber_belts')
		.inputFluids(Fluid.of('gtceu:lubricant', 2000))
		.itemOutputs('mts:belroftmotors.bee_i3_engine')
		.EUt(GTValues.VHA[GTValues.LV])
		.duration(20 * 20)
		.circuit(6)
		.addMaterialInfo(true)

	event.recipes.gtceu.assembler('mts:belroftmotors.enginepounderv8')
		.itemInputs('2x mts:mtsofficialpack.sparkplug', '2x #forge:tiny_fluid_pipes/steel', 'gtceu:lv_electric_piston', '8x #forge:foils/invar', '8x #tfg:rubber_rings', '#tfg:rubber_belts')
		.inputFluids(Fluid.of('gtceu:lubricant', 2000))
		.itemOutputs('mts:belroftmotors.enginepounderv8')
		.EUt(GTValues.VHA[GTValues.LV])
		.duration(20 * 20)
		.circuit(7)
		.addMaterialInfo(true)

	event.recipes.gtceu.assembler('mts:mtsofficialpack.engineamci4')
		.itemInputs('2x mts:mtsofficialpack.sparkplug', '2x #forge:tiny_fluid_pipes/steel', 'gtceu:lv_electric_piston', '8x #forge:foils/wrought_iron', '8x #tfg:rubber_rings', '#tfg:rubber_belts')
		.inputFluids(Fluid.of('gtceu:lubricant', 2000))
		.itemOutputs('mts:mtsofficialpack.engineamci4')
		.EUt(GTValues.VHA[GTValues.LV])
		.duration(20 * 20)
		.circuit(8)
		.addMaterialInfo(true)

	event.recipes.gtceu.assembler('mts:mtsofficialpack.enginedetroitdiesel')
		.itemInputs('2x mts:mtsofficialpack.sparkplug', '2x #forge:tiny_fluid_pipes/steel', 'gtceu:lv_electric_piston', '8x #forge:foils/wrought_iron', '8x #tfg:rubber_rings', '#tfg:rubber_belts')
		.inputFluids(Fluid.of('gtceu:lubricant', 2000))
		.itemOutputs('mts:mtsofficialpack.enginedetroitdiesel')
		.EUt(GTValues.VHA[GTValues.LV])
		.duration(20 * 20)
		.circuit(9)
		.addMaterialInfo(true)

	event.recipes.gtceu.assembler('mts:belroftmotors.engine_comet_i4')
		.itemInputs('2x mts:mtsofficialpack.sparkplug', 'gtceu:lv_electric_piston', '8x #forge:foils/invar', '8x #tfg:rubber_rings', '#tfg:rubber_belts')
		.inputFluids(Fluid.of('gtceu:lubricant', 2000))
		.itemOutputs('mts:belroftmotors.engine_comet_i4')
		.EUt(GTValues.VHA[GTValues.LV])
		.duration(20 * 20)
		.circuit(10)
		.addMaterialInfo(true)

	event.recipes.gtceu.assembler('mts:belroftmotors.engine_royal_v8')
		.itemInputs('2x mts:mtsofficialpack.sparkplug', 'gtceu:lv_electric_piston', '8x #forge:foils/invar', '8x #tfg:rubber_rings', '#tfg:rubber_belts')
		.inputFluids(Fluid.of('gtceu:lubricant', 2000))
		.itemOutputs('mts:belroftmotors.engine_royal_v8')
		.EUt(GTValues.VHA[GTValues.LV])
		.duration(20 * 20)
		.circuit(11)
		.addMaterialInfo(true)

	// MV
	event.recipes.gtceu.assembler('mts:mtsofficialpack.engineallison250')
		.itemInputs('2x #forge:rotors/magnalium', '8x mts:mtsofficialpack.sparkplug', '10x #forge:tiny_fluid_pipes/aluminium', 'gtceu:mv_electric_piston', '16x #forge:foils/magnalium', '16x #tfg:rubber_rings')
		.inputFluids(Fluid.of('gtceu:lubricant', 4000))
		.itemOutputs('mts:mtsofficialpack.engineallison250')
		.EUt(GTValues.VHA[GTValues.MV])
		.duration(20 * 20)
		.circuit(1)
		.addMaterialInfo(true)

	event.recipes.gtceu.assembler('mts:mtsofficialpack.enginelycomingo360')
		.itemInputs('2x #forge:rotors/magnalium', '8x mts:mtsofficialpack.sparkplug', '10x #forge:tiny_fluid_pipes/aluminium', 'gtceu:mv_electric_piston', '16x #forge:foils/magnalium', '16x #tfg:rubber_rings')
		.inputFluids(Fluid.of('gtceu:lubricant', 4000))
		.itemOutputs('mts:mtsofficialpack.enginelycomingo360')
		.EUt(GTValues.VHA[GTValues.MV])
		.duration(20 * 20)
		.circuit(2)
		.addMaterialInfo(true)

	event.recipes.gtceu.assembler('mts:belroftmotors.engine_barracuda')
		.itemInputs('2x mts:mtsofficialpack.sparkplug', '4x #forge:tiny_fluid_pipes/aluminium', 'gtceu:mv_electric_piston', '16x #forge:foils/magnalium', '16x #tfg:rubber_rings', '#tfg:rubber_belts')
		.inputFluids(Fluid.of('gtceu:lubricant', 2000))
		.itemOutputs('mts:belroftmotors.engine_barracuda')
		.EUt(GTValues.VHA[GTValues.MV])
		.duration(20 * 20)
		.circuit(3)
		.addMaterialInfo(true)

	event.recipes.gtceu.assembler('mts:belroftmotors.engine_highlander_v8')
		.itemInputs('4x mts:mtsofficialpack.sparkplug', '8x #forge:tiny_fluid_pipes/aluminium', 'gtceu:mv_electric_piston', '16x #forge:foils/magnalium', '16x #tfg:rubber_rings', '#tfg:rubber_belts')
		.inputFluids(Fluid.of('gtceu:lubricant', 2000))
		.itemOutputs('mts:belroftmotors.engine_highlander_v8')
		.EUt(GTValues.VHA[GTValues.MV])
		.duration(20 * 20)
		.circuit(4)
		.addMaterialInfo(true)

	event.shapeless('mts:belroftmotors.engine_highlander_v8_snorkel', ['mts:belroftmotors.engine_highlander_v8', 'tfg:snorkel', '#forge:tools/wrenches'])
		.id('tfg:shapeless/who_up_snorkeling_they_engine')

	event.recipes.tfc.extra_products_shapeless_crafting(
		'tfg:snorkel',
		event.shapeless('mts:belroftmotors.engine_highlander_v8', ['mts:belroftmotors.engine_highlander_v8_snorkel', '#forge:tools/wrenches']))
		.id('tfg:shapeless/unsnorkels_ur_engine')

	event.recipes.gtceu.assembler('mts:belroftmotors.engine_granite')
		.itemInputs('6x mts:mtsofficialpack.sparkplug', '10x #forge:tiny_fluid_pipes/aluminium', 'gtceu:mv_electric_piston', '16x #forge:foils/magnalium', '16x #tfg:rubber_rings', '#tfg:rubber_belts')
		.inputFluids(Fluid.of('gtceu:lubricant', 2000))
		.itemOutputs('mts:belroftmotors.engine_granite')
		.EUt(GTValues.VHA[GTValues.MV])
		.duration(20 * 20)
		.circuit(5)
		.addMaterialInfo(true)

	event.recipes.gtceu.assembler('mts:belroftmotors.engine_turbo_hauler_v8')
		.itemInputs('6x mts:mtsofficialpack.sparkplug', '8x #forge:tiny_fluid_pipes/aluminium', 'gtceu:mv_electric_piston', '16x #forge:foils/magnalium', '16x #tfg:rubber_rings', '#tfg:rubber_belts')
		.inputFluids(Fluid.of('gtceu:lubricant', 2000))
		.itemOutputs('mts:belroftmotors.engine_turbo_hauler_v8')
		.EUt(GTValues.VHA[GTValues.MV])
		.duration(20 * 20)
		.circuit(6)
		.addMaterialInfo(true)

	event.recipes.gtceu.assembler('mts:belroftmotors.engine_flatliner_h8')
		.itemInputs('6x mts:mtsofficialpack.sparkplug', '10x #forge:tiny_fluid_pipes/aluminium', 'gtceu:mv_electric_piston', '16x #forge:foils/magnalium', '16x #tfg:rubber_rings', '#tfg:rubber_belts')
		.inputFluids(Fluid.of('gtceu:lubricant', 2000))
		.itemOutputs('mts:belroftmotors.engine_flatliner_h8')
		.EUt(GTValues.VHA[GTValues.MV])
		.duration(20 * 20)
		.circuit(7)
		.addMaterialInfo(true)

	event.recipes.gtceu.assembler('mts:belroftmotors.engine_nebula_i6')
		.itemInputs('4x mts:mtsofficialpack.sparkplug', '8x #forge:tiny_fluid_pipes/aluminium', 'gtceu:mv_electric_piston', '16x #forge:foils/magnalium', '16x #tfg:rubber_rings', '#tfg:rubber_belts')
		.inputFluids(Fluid.of('gtceu:lubricant', 2000))
		.itemOutputs('mts:belroftmotors.engine_nebula_i6')
		.EUt(GTValues.VHA[GTValues.MV])
		.duration(20 * 20)
		.circuit(8)
		.addMaterialInfo(true)

	event.recipes.gtceu.assembler('mts:belroftmotors.engine_sunbeam_v8')
		.itemInputs('4x mts:mtsofficialpack.sparkplug', '8x #forge:tiny_fluid_pipes/aluminium', 'gtceu:mv_electric_piston', '16x #forge:foils/magnalium', '16x #tfg:rubber_rings', '#tfg:rubber_belts')
		.inputFluids(Fluid.of('gtceu:lubricant', 2000))
		.itemOutputs('mts:belroftmotors.engine_sunbeam_v8')
		.EUt(GTValues.VHA[GTValues.MV])
		.duration(20 * 20)
		.circuit(9)
		.addMaterialInfo(true)

	// HV
	event.recipes.gtceu.assembler('mts:mtsofficialpack.enginepw610f')
		.itemInputs('4x #forge:rotors/chromium', '64x #forge:bolts/stainless_steel', '16x #forge:foils/rene_41', '10x #forge:tiny_fluid_pipes/stainless_steel', '32x #forge:foils/vanadium_steel', '32x #tfg:rubber_rings', '#tfg:rubber_belts')
		.inputFluids(Fluid.of('gtceu:lubricant', 8000))
		.itemOutputs('mts:mtsofficialpack.enginepw610f')
		.EUt(GTValues.VHA[GTValues.HV])
		.duration(20 * 20)
		.circuit(1)
		.addMaterialInfo(true)

	event.recipes.gtceu.assembler('mts:mtsofficialpack.enginefordfe428')
		.itemInputs('16x mts:mtsofficialpack.sparkplug', '10x #forge:tiny_fluid_pipes/stainless_steel', 'gtceu:hv_electric_piston', '32x #forge:foils/vanadium_steel', '32x #tfg:rubber_rings', '#tfg:rubber_belts')
		.inputFluids(Fluid.of('gtceu:lubricant', 8000))
		.itemOutputs('mts:mtsofficialpack.enginefordfe428')
		.EUt(GTValues.VHA[GTValues.HV])
		.duration(20 * 20)
		.circuit(2)
		.addMaterialInfo(true)

	event.recipes.gtceu.assembler('mts:mtsofficialpack.enginemercedesm102')
		.itemInputs('16x mts:mtsofficialpack.sparkplug', '10x #forge:tiny_fluid_pipes/stainless_steel', 'gtceu:hv_electric_piston', '32x #forge:foils/vanadium_steel', '32x #tfg:rubber_rings', '#tfg:rubber_belts')
		.inputFluids(Fluid.of('gtceu:lubricant', 8000))
		.itemOutputs('mts:mtsofficialpack.enginemercedesm102')
		.EUt(GTValues.VHA[GTValues.HV])
		.duration(20 * 20)
		.circuit(3)
		.addMaterialInfo(true)

}