"use strict";

function registerTFGBiodieselRecipes(event) {

	// Remove base GT biodiesel recipes.
	['seed_oil', 'fish_oil'].forEach(oil => {
		['ethanol', 'methanol'].forEach(alcohol => {
			event.remove({id: `gtceu:chemical_reactor/glycerol_from_${oil}_${alcohol}`});
			event.remove({id: `gtceu:large_chemical_reactor/glycerol_from_${oil}_${alcohol}`});
			event.remove({id: `gtceu:large_chemical_reactor/glycerol_from_${oil}_${alcohol}_9`});
		});
	});

	// Organic Alcohols
	[{id: '#tfg:proofed_alcohols', amount: 400}, {id: '#tfg:unproofed_alcohols', amount: 1000}].forEach(alcohol => {
		let id = global.linuxUnfucker(alcohol.id);

		// ====================== High Quality Oils ======================
		// Base
		event.recipes.gtceu.chemical_reactor(`tfg:high_quality_organic_oils/${id}/biodiesel`)
			.inputFluids(`${alcohol.id} ${alcohol.amount}`, '#tfg:high_quality_organic_oils 4000')
			.itemInputs('#forge:tiny_dusts/sodium_hydroxide')
			.outputFluids(Fluid.of('gtceu:bio_diesel', 6000))
			.duration(20 * 10)
			.EUt(GTValues.VHA[GTValues.ULV]);

		event.recipes.gtceu.large_chemical_reactor(`tfg:high_quality_organic_oils/${id}/biodiesel_x9`)
			.inputFluids(`${alcohol.id} ${alcohol.amount * 9}`, `#tfg:high_quality_organic_oils ${4000 * 9}`)
			.itemInputs('#forge:dusts/sodium_hydroxide')
			.outputFluids(Fluid.of('gtceu:bio_diesel', 6000 * 9))
			.duration(20 * 10 * 9)
			.EUt(GTValues.VHA[GTValues.ULV]);

		// Stillage
		event.recipes.gtceu.chemical_reactor(`tfg:high_quality_organic_oils/${id}/stillage/biodiesel`)
			.inputFluids(`${alcohol.id} ${alcohol.amount - 100}`, `#tfg:high_quality_organic_oils ${4000 - 500}`)
			.itemInputs('#forge:tiny_dusts/sodium_hydroxide', '#forge:tiny_dusts/stillage')
			.outputFluids(Fluid.of('gtceu:bio_diesel', 6000))
			.duration(20 * 10)
			.EUt(GTValues.VHA[GTValues.ULV]);

		event.recipes.gtceu.large_chemical_reactor(`tfg:high_quality_organic_oils/${id}/stillage/biodiesel_x9`)
			.inputFluids(`${alcohol.id} ${(alcohol.amount - 100) * 9}`, `#tfg:high_quality_organic_oils ${(4000 - 500) * 9}`)
			.itemInputs('#forge:dusts/sodium_hydroxide', '#forge:dusts/stillage')
			.outputFluids(Fluid.of('gtceu:bio_diesel', 6000 * 9))
			.duration(20 * 10 * 9)
			.EUt(GTValues.VHA[GTValues.ULV]);

		// Mixer
		event.recipes.gtceu.mixer(`tfg:high_quality_organic_oils/${id}/biodiesel`)
			.inputFluids(`${alcohol.id} ${alcohol.amount}`, '#tfg:high_quality_organic_oils 1000')
			.itemInputs('#forge:tiny_dusts/sodium_hydroxide')
			.outputFluids(Fluid.of('gtceu:bio_diesel', 500))
			.duration(20 * 10)
			.EUt(GTValues.VHA[GTValues.ULV]);

		// ====================== Low Quality Oils ======================
		// Base
		event.recipes.gtceu.chemical_reactor(`tfg:low_quality_organic_oils/${id}/biodiesel`)
			.inputFluids(`${alcohol.id} ${alcohol.amount}`, '#tfg:low_quality_organic_oils 6000')
			.itemInputs('#forge:tiny_dusts/sodium_hydroxide')
			.outputFluids(Fluid.of('gtceu:bio_diesel', 6000))
			.duration(20 * 10)
			.EUt(GTValues.VHA[GTValues.ULV]);

		event.recipes.gtceu.large_chemical_reactor(`tfg:low_quality_organic_oils/${id}/biodiesel_x9`)
			.inputFluids(`${alcohol.id} ${alcohol.amount * 9}`, `#tfg:low_quality_organic_oils ${6000 * 9}`)
			.itemInputs('#forge:dusts/sodium_hydroxide')
			.outputFluids(Fluid.of('gtceu:bio_diesel', 6000 * 9))
			.duration(20 * 10 * 9)
			.EUt(GTValues.VHA[GTValues.ULV]);

		// Stillage
		event.recipes.gtceu.chemical_reactor(`tfg:low_quality_organic_oils/${id}/stillage/biodiesel`)
			.inputFluids(`${alcohol.id} ${alcohol.amount - 100}`, `#tfg:low_quality_organic_oils ${6000 - 500}`)
			.itemInputs('#forge:tiny_dusts/sodium_hydroxide', '#forge:tiny_dusts/stillage')
			.outputFluids(Fluid.of('gtceu:bio_diesel', 6000))
			.duration(20 * 10)
			.EUt(GTValues.VHA[GTValues.ULV]);

		event.recipes.gtceu.large_chemical_reactor(`tfg:low_quality_organic_oils/${id}/stillage/biodiesel_x9`)
			.inputFluids(`${alcohol.id} ${(alcohol.amount - 100) * 9}`, `#tfg:low_quality_organic_oils ${(6000 - 500) * 9}`)
			.itemInputs('#forge:dusts/sodium_hydroxide', '#forge:dusts/stillage')
			.outputFluids(Fluid.of('gtceu:bio_diesel', 6000 * 9))
			.duration(20 * 10 * 9)
			.EUt(GTValues.VHA[GTValues.ULV]);

		// Mixer
		event.recipes.gtceu.mixer(`tfg:low_quality_organic_oils/${id}/biodiesel`)
			.inputFluids(`${alcohol.id} ${alcohol.amount}`, '#tfg:low_quality_organic_oils 1500')
			.itemInputs('#forge:tiny_dusts/sodium_hydroxide')
			.outputFluids(Fluid.of('gtceu:bio_diesel', 500))
			.duration(20 * 10)
			.EUt(GTValues.VHA[GTValues.ULV]);
	});

	// Pure Alcohols
	['ethanol', 'methanol'].forEach(alcohol => {
		// High Quality Oils
		event.recipes.gtceu.chemical_reactor(`tfg:high_quality_organic_oils/${alcohol}/biodiesel`)
			.inputFluids('#tfg:high_quality_organic_oils 4000', Fluid.of(`gtceu:${alcohol}`, 1000))
			.itemInputs('#forge:tiny_dusts/sodium_hydroxide')
			.outputFluids(Fluid.of('gtceu:glycerol', 1000), Fluid.of('gtceu:bio_diesel', 6000))
			.duration(20 * 10)
			.EUt(GTValues.VHA[GTValues.LV]);

		event.recipes.gtceu.large_chemical_reactor(`tfg:high_quality_organic_oils/${alcohol}/biodiesel_x9`)
			.inputFluids(`#tfg:high_quality_organic_oils ${4000 * 9}`, Fluid.of(`gtceu:${alcohol}`, 1000 * 9))
			.itemInputs('#forge:dusts/sodium_hydroxide')
			.outputFluids(Fluid.of('gtceu:glycerol', 1000 * 9), Fluid.of('gtceu:bio_diesel', 6000 * 9))
			.duration(20 * 10 * 9)
			.EUt(GTValues.VHA[GTValues.LV]);

		// Low Quality Oils
		event.recipes.gtceu.chemical_reactor(`tfg:low_quality_organic_oils/${alcohol}/biodiesel`)
			.inputFluids('#tfg:low_quality_organic_oils 6000', Fluid.of(`gtceu:${alcohol}`, 1000))
			.itemInputs('#forge:tiny_dusts/sodium_hydroxide')
			.outputFluids(Fluid.of('gtceu:glycerol', 1000), Fluid.of('gtceu:bio_diesel', 6000))
			.duration(20 * 10)
			.EUt(GTValues.VHA[GTValues.LV]);

		event.recipes.gtceu.large_chemical_reactor(`tfg:low_quality_organic_oils/${alcohol}/biodiesel_x9`)
			.inputFluids(`#tfg:low_quality_organic_oils ${6000 * 9}`, Fluid.of(`gtceu:${alcohol}`, 1000 * 9))
			.itemInputs('#forge:dusts/sodium_hydroxide')
			.outputFluids(Fluid.of('gtceu:glycerol', 1000 * 9), Fluid.of('gtceu:bio_diesel', 6000 * 9))
			.duration(20 * 10 * 9)
			.EUt(GTValues.VHA[GTValues.LV]);
	});
}
