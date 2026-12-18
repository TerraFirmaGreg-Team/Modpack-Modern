"use strict";

function registerTFGBiomassRecipes(event) {

	event.replaceOutput({ id: 'gtceu:distillery/distill_biomass_to_water' }, 'gtceu:wood_dust', 'gtceu:carbon_dust');
	event.replaceOutput({ id: 'gtceu:distillery/distill_biomass_to_ethanol' }, 'gtceu:wood_dust', 'gtceu:carbon_dust');
	event.replaceOutput({ id: 'gtceu:distillation_tower/distill_biomass' }, 'gtceu:wood_dust', 'gtceu:carbon_dust');
	event.remove({ id: 'gtceu:brewery/biomass_from_glow_berries' });
	event.remove({ id: 'gtceu:brewery/biomass_from_sapling' });
	event.remove({ id: 'gtceu:brewery/biomass_from_bio_chaff' });

	//#region Biomass & Plant Ball

	const biomassInputs = [
		{ id: '#forge:seeds', biomass: 100, plantBall: 4 },
		{ id: '#minecraft:saplings', biomass: 100, plantBall: 1 },
		{ id: '#tfc:foods', biomass: 100, plantBall: 8 },
		{ id: '#tfc:plants', biomass: 100, plantBall: 4 },
		{ id: '#tfg:moon_plants', biomass: 100, plantBall: 4 },
		{ id: '#tfg:mars_plants', biomass: 100, plantBall: 4 },
		{ id: '#tfg:venus_plants', biomass: 100, plantBall: 4 },
		{ id: '#tfc:corals', biomass: 100, plantBall: 4 },
		{ id: 'minecraft:spider_eye', biomass: 100 },
		{ id: '#minecraft:leaves', biomass: 20 },
		{ id: '#tfc:fallen_leaves', biomass: 20 },
		{ id: '#createaddition:plants', biomass: 20, plantBall: 10 },
		{ id: '#minecraft:wart_blocks', biomass: 100, plantBall: 4 },
		{ id: '#forge:dusts/stillage', biomass: 100, plantBall: 1 },
		{ id: '#forge:small_dusts/stillage', biomass: 25, plantBall: 4 },
		{ id: 'gtceu:bio_chaff', biomass: 750, plantBall: 1 }
	];

	biomassInputs.forEach(entry => {
		let recipeId = global.linuxUnfucker(entry.id);

		if (entry.biomass) {
			event.recipes.gtceu.brewery(`tfg:biomass_from_${recipeId}`)
				.itemInputs(entry.id)
				.inputFluids(`#tfc:any_water ${entry.biomass}`)
				.outputFluids(Fluid.of('gtceu:biomass', entry.biomass))
				.duration(100)
				.EUt(3);
		}

		if (entry.plantBall) {
			event.recipes.gtceu.compressor(`tfg:plant_ball_from_${recipeId}`)
				.itemInputs(`${entry.plantBall}x ${entry.id}`)
				.itemOutputs('gtceu:plant_ball')
				.duration(300)
				.EUt(2);
		}
	});

	//#endregion

	// Sugar
	event.recipes.gtceu.centrifuge('sugar_from_sugarcane')
		.itemInputs('tfc:food/sugarcane')
		.inputFluids("#tfg:clean_water 600")
		.itemOutputs('minecraft:sugar', 'gtceu:plant_ball')
		.duration(800)
		.EUt(6)

	event.recipes.gtceu.extractor('sugar_from_honey')
		.itemInputs('firmalife:raw_honey')
		.itemOutputs('minecraft:sugar')
		.duration(400)
		.EUt(6)

	event.recipes.gtceu.centrifuge('tfg:beets_to_sugar')
		.itemInputs('5x tfc:food/beet')
		.inputFluids(Fluid.of('tfc:salt_water', 1000))
		.itemOutputs('3x minecraft:sugar', '3x gtceu:plant_ball', '1x #forge:dusts/salt')
		.outputFluids(Fluid.of('minecraft:water', 1000))
		.duration(800)
		.EUt(7)
		.circuit(3)

	// Misc

	event.recipes.gtceu.macerator('macerate_meat_to_dust')
		.itemInputs('#tfc:foods/meats')
		.itemOutputs('gtceu:meat_dust', 'gtceu:tiny_bone_dust')
		.duration(100)
		.EUt(2)
}
