// priority: 0
"use strict";

function registerTFGBouleRecipes(event) {
	
	// Silicon seed crystal

	event.recipes.gtceu.chemical_reactor('tfg:chlorosilanes')
		.itemInputs('4x #forge:dusts/silicon')
		.inputFluids('gtceu:hydrochloric_acid 6000', 'gtceu:hydrogen 4000')
		.outputFluids('tfg:chlorosilane 3000', 'tfg:trichlorosilane 1000')
		.circuit(1)
		.duration(3 * 20)
		.EUt(GTValues.VHA[GTValues.MV])

	event.recipes.gtceu.chemical_reactor('tfg:silane')
		.inputFluids('tfg:chlorosilane 3000', 'tfg:trichlorosilane 1000')
		.outputFluids('tfg:dichlorosilane 3000', 'tfg:silane 1000')
		.duration(3 * 20)
		.EUt(GTValues.VHA[GTValues.MV])

	event.recipes.gtceu.large_chemical_reactor('tfg:silane_shortcut')
		.itemInputs('4x #forge:dusts/silicon')
		.inputFluids('gtceu:hydrochloric_acid 6000', 'gtceu:hydrogen 4000')
		.outputFluids('tfg:dichlorosilane 3000', 'tfg:silane 1000')
		.circuit(2)
		.duration(5 * 20)
		.EUt(GTValues.VHA[GTValues.HV])

	event.recipes.gtceu.electrolyzer('tfg:silane_decomp')
		.inputFluids('tfg:silane 1000')
		.outputFluids('gtceu:hydrogen 4000')
		.itemOutputs('#forge:dusts/polysilicon')
		.duration(3 * 20)
		.EUt(GTValues.VA[GTValues.MV])

	event.recipes.gtceu.autoclave('tfg:silicon_seed_crystal')
		.itemInputs('#forge:dusts/polysilicon')
		.inputFluids('minecraft:water 250')
		.chancedOutput('tfg:silicon_seed_crystal', 7500)
		.duration(30 * 20)
		.EUt(24)

	event.recipes.gtceu.autoclave('tfg:silicon_seed_crystal_distilled')
		.itemInputs('#forge:dusts/polysilicon')
		.inputFluids('gtceu:distilled_water 50')
		.itemOutputs('tfg:silicon_seed_crystal')
		.duration(15 * 20)
		.EUt(24)

	// Crucible

	event.recipes.gtceu.arc_furnace('tfg:quartz_crucible')
		.itemInputs('5x #forge:dusts/quartzite')
		.notConsumable('tfc:crucible')
		.itemOutputs('tfg:quartz_crucible')
		.duration(20 * 20)
		.EUt(GTValues.VA[GTValues.LV])

	event.recipes.gtceu.arc_furnace('tfg:quartz_crucible_nether')
		.itemInputs('5x #forge:dusts/nether_quartz')
		.notConsumable('tfc:crucible')
		.itemOutputs('tfg:quartz_crucible')
		.duration(20 * 20)
		.EUt(GTValues.VA[GTValues.LV])

	event.recipes.gtceu.assembler('tfg:cold_crucible')
		.itemInputs('tfg:quartz_crucible', '8x #forge:small_fluid_pipes/copper', '8x #forge:foils/annealed_copper', Item.of('gtceu:rtm_alloy_single_wire', 2))
		.inputFluids('minecraft:water 1000')
		.itemOutputs('tfg:cold_crucible')
		.duration(30 * 20)
		.EUt(GTValues.VA[GTValues.EV])

	// Yttrium for Zirconia Boule

	event.recipes.gtceu.chemical_reactor('tfg:yttrium_oxide')
		.itemInputs('2x #forge:dusts/yttrium')
		.inputFluids('gtceu:oxygen 3000')
		.itemOutputs('5x #forge:dusts/yttrium_oxide')
		.duration(8 * 20)
		.EUt(GTValues.VA[GTValues.HV])

	event.recipes.gtceu.mixer('tfg:yttria_stabilized_zirconia')
		.itemInputs(Item.of('tfg:zirconium_oxide_dust', 11), Item.of('tfg:yttrium_oxide_dust', 1))
		.itemOutputs(Item.of('tfg:yttria_stabilized_zirconia_dust', 12))
		.duration(20 * 15)
		.EUt(GTValues.VA[GTValues.EV])

	// Zirconia Wafer

	event.recipes.gtceu.cutter('tfg:zirconia_wafer')
		.itemInputs('tfg:zirconia_boule')
		.itemOutputs('48x tfg:zirconia_wafer')
		.cleanroom(CleanroomType.CLEANROOM)
		.duration(80 * 20)
		.EUt(GTValues.VA[GTValues.EV])

	// Zirconia Wafer engraving

	const ZIRCONIA_ENGRAVINGS = [
		['ilc',   'ilc_wafer',         'red',        6, 350],
		['ram',   'ram_wafer',         'green',      6, 350],
		['cpu',   'cpu_wafer',         'light_blue',   6, 350],
		['ulpic', 'ulpic_wafer',       'blue',       6, 350],
		['lpic',  'lpic_wafer',        'orange',     6, 350],
		['ssoc',  'simple_soc_wafer',  'cyan',       6, 350],
		['nand',  'nand_memory_wafer', 'gray',       2, 700],
		['pic',   'mpic_wafer',        'brown',      2, 700],
		['soc',   'soc_wafer',         'magenta',    2, 700],
		['nor',   'nor_memory_wafer',  'rose_quartz',  1, 900]
	]

	ZIRCONIA_ENGRAVINGS.forEach(([name, chip, lens, count, duration]) => {
		event.recipes.gtceu.laser_engraver(`tfg:engrave_${name}_zirconia`)
			.itemInputs('tfg:zirconia_wafer')
			.notConsumable(`#forge:lenses/${lens}`)
			.itemOutputs(`${count}x gtceu:${chip}`)
			.cleanroom(CleanroomType.CLEANROOM)
			.duration(duration)
			.EUt(GTValues.VA[GTValues.EV])
	})

	// Venus Wafer Rework

	event.replaceInput({ id: 'gtceu:laser_engraver/engrave_soc_phosphorus' }, '#forge:lenses/yellow', '#forge:lenses/magenta')
	event.replaceInput({ id: 'gtceu:laser_engraver/engrave_soc_naquadah' }, '#forge:lenses/yellow', '#forge:lenses/magenta')
	event.replaceInput({ id: 'gtceu:laser_engraver/engrave_soc_neutronium' }, '#forge:lenses/yellow', '#forge:lenses/magenta')

	// Boules

	event.recipes.tfg.high_temperature_precision_fabricator('tfg:silicon_boule')
		.chancedInput('tfg:quartz_crucible', 500) // 5% chance
		.itemInputs('1x tfg:silicon_seed_crystal', '#forge:small_dusts/gallium_arsenide', '#tfg:precision_fabricator_holder_rods')
		.inputFluids(Fluid.of('tfg:polysilicon', 32 * 144))
		.itemOutputs('gtceu:silicon_boule')
		.circuit(1)
		.duration(450 * 20)
		.addData("ebf_temp", 1784)
		.addCondition(TFGConditions.crucible('tfg:quartz_crucible'))
		.EUt(GTValues.VA[GTValues.MV])

	event.recipes.tfg.high_temperature_precision_fabricator('tfg:silicon_boule_cleanroom')
		.chancedInput('tfg:quartz_crucible', 500) // 5% chance
		.itemInputs('1x tfg:silicon_seed_crystal', '#forge:small_dusts/gallium_arsenide', '#tfg:precision_fabricator_holder_rods')
		.inputFluids(Fluid.of('tfg:polysilicon', 32 * 144))
		.itemOutputs('gtceu:silicon_boule')
		.circuit(2)
		// Duration discount if in a cleanroom
		.cleanroom(CleanroomType.CLEANROOM)
		.duration(300 * 20)
		.addData("ebf_temp", 1784)
		.addCondition(TFGConditions.crucible('tfg:quartz_crucible'))
		.EUt(GTValues.VA[GTValues.MV])
			
	event.recipes.tfg.high_temperature_precision_fabricator('tfg:phosphorus_boule')
		.chancedInput('tfg:quartz_crucible', 2000) // 20% chance
		.itemInputs('4x tfg:silicon_seed_crystal', '8x #forge:dusts/phosphorus', '2x #forge:small_dusts/gallium_arsenide', '#tfg:precision_fabricator_holder_rods')
		.inputFluids(Fluid.of('tfg:polysilicon', 64 * 144), 'gtceu:nitrogen 8000')
		.itemOutputs('gtceu:phosphorus_boule')
		.circuit(3)
		.cleanroom(CleanroomType.CLEANROOM)
		.duration(600 * 20)
		.addData("ebf_temp", 2484)
		.addCondition(TFGConditions.crucible('tfg:quartz_crucible'))
		.EUt(GTValues.VA[GTValues.HV])

	event.recipes.tfg.high_temperature_precision_fabricator('tfg:zirconia_boule')
		.chancedInput('tfg:cold_crucible', 1000) // 10% chance
		.itemInputs('8x tfg:silicon_seed_crystal', '16x #forge:dusts/zirconium', '#forge:dusts/gallium_arsenide', '#tfg:precision_fabricator_holder_rods')
		.inputFluids(Fluid.of('tfg:polysilicon', 128 * 144), Fluid.of('tfg:yttria_stabilized_zirconia', 144 * 8), 'gtceu:helium 8000')
		.itemOutputs('tfg:zirconia_boule')
		.circuit(4)
		.cleanroom(CleanroomType.CLEANROOM)
		.duration(800 * 20)
		.addData("ebf_temp", 4500)
		.addCondition(TFGConditions.crucible('tfg:cold_crucible'))
		.EUt(GTValues.VA[GTValues.IV])

	event.recipes.tfg.high_temperature_precision_fabricator('tfg:naquadah_boule')
		.chancedInput('tfg:cold_crucible', 2000) // 20% chance
		.itemInputs('16x tfg:silicon_seed_crystal', '2x #forge:dusts/gallium_arsenide', '#tfg:precision_fabricator_holder_rods')
		.inputFluids(Fluid.of('tfg:polysilicon', 256 * 144), 'gtceu:naquadah 144', 'gtceu:argon 8000')
		.itemOutputs('gtceu:naquadah_boule')
		.circuit(5)
		.cleanroom(CleanroomType.CLEANROOM)
		.duration(750 * 20)
		.addData("ebf_temp", 5400)
		.addCondition(TFGConditions.crucible('tfg:cold_crucible'))
		.EUt(GTValues.VA[GTValues.LuV])

	event.recipes.tfg.high_temperature_precision_fabricator('tfg:neutronium_boule')
		.chancedInput('tfg:cold_crucible', 5000) // 50% chance
		.itemInputs('32x tfg:silicon_seed_crystal', '4x #forge:dusts/gallium_arsenide', '#tfg:precision_fabricator_holder_rods')
		.inputFluids(Fluid.of('tfg:polysilicon', 512 * 144), Fluid.of('gtceu:neutronium', 144 * 4), 'gtceu:xenon 8000')
		.itemOutputs('gtceu:neutronium_boule')
		.circuit(6)
		.cleanroom(CleanroomType.CLEANROOM)
		.duration(900 * 20)
		.addData("ebf_temp", 6484)
		.addCondition(TFGConditions.crucible('tfg:cold_crucible'))
		.EUt(GTValues.VA[GTValues.ZPM])

	event.remove({ id: 'gtceu:electric_blast_furnace/silicon_boule' })
	event.remove({ id: 'gtceu:electric_blast_furnace/phosphorus_boule' })
	event.remove({ id: 'gtceu:electric_blast_furnace/naquadah_boule' })
	event.remove({ id: 'gtceu:electric_blast_furnace/neutronium_boule' })
	event.remove({ id: 'gtceu:laser_engraver/engrave_nor_phosphorus' })

	//event.remove({ id: 'gtceu:chemical_reactor/hpic_wafer' })
	//event.remove({ id: 'gtceu:large_chemical_reactor/hpic_wafer' })
}