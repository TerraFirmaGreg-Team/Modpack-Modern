// priority: 0
"use strict";

function registerTFCTextileRecipes(event) {

	// Cloth

	const cloths = [
		{ name: "phantom_silk", material: "tfg:phantom_silk", hides: '#tfc_textile:cooling_animal_furs' },
		{ name: "linen", material: "tfg:linen_cloth", hides: '#tfc_textile:cooling_animal_furs' },
		{ name: "cotton", material: "tfc_textile:cotton_cloth", hides: '#tfc_textile:warming_animal_furs' }
	]

	cloths.forEach(cloth => {

		event.recipes.tfc.damage_inputs_shaped_crafting(
		event.shaped(`tfc_textile:${cloth.name}_hat`, [
			"AAA",
			"BBB",
			" C "
		], {
			A: cloth.material,
			B: '#forge:string',
			C: '#tfc:sewing_needles'
		})).id(`tfg:shaped/${cloth.name}_hat`)

		event.recipes.tfc.damage_inputs_shaped_crafting(
		event.shaped(`tfc_textile:${cloth.name}_hat`, [
			"ADA",
			"BBB",
			" C "
		], {
			A: cloth.material,
			B: '#forge:string',
			C: '#tfc:sewing_needles',
			D: [cloth.hides, '#forge:leather']
		})).id(`tfg:shaped/${cloth.name}_hat_hide`)

		event.recipes.tfc.damage_inputs_shaped_crafting(
		event.shaped(`tfc_textile:${cloth.name}_shirt`, [
			"BCB",
			"ABA",
			"AAA"
		], {
			A: cloth.material,
			B: '#forge:string',
			C: '#tfc:sewing_needles'
		})).id(`tfg:shaped/${cloth.name}_shirt`)

		event.recipes.tfc.damage_inputs_shaped_crafting(
		event.shaped(`tfc_textile:${cloth.name}_shirt`, [
			"BCB",
			"ABA",
			"DAD"
		], {
			A: cloth.material,
			B: '#forge:string',
			C: '#tfc:sewing_needles',
			D: [cloth.hides, '#forge:leather']
		})).id(`tfg:shaped/${cloth.name}_shirt_hide`)

		event.recipes.tfc.damage_inputs_shaped_crafting(
		event.shaped(`tfc_textile:${cloth.name}_pants`, [
			"BBB",
			"ACA",
			"A A"
		], {
			A: cloth.material,
			B: '#forge:string',
			C: '#tfc:sewing_needles'
		})).id(`tfg:shaped/${cloth.name}_pants`)

		event.recipes.tfc.damage_inputs_shaped_crafting(
		event.shaped(`tfc_textile:${cloth.name}_pants`, [
			"BBB",
			"DCD",
			"A A"
		], {
			A: cloth.material,
			B: '#forge:string',
			C: '#tfc:sewing_needles',
			D: [cloth.hides, '#forge:leather']
		})).id(`tfg:shaped/${cloth.name}_pants_hide`)

		event.recipes.tfc.damage_inputs_shaped_crafting(
		event.shaped(`tfc_textile:${cloth.name}_socks`, [
			"BCB",
			"A A",
			"D D"
		], {
			A: cloth.material,
			B: '#forge:string',
			C: '#tfc:sewing_needles',
			D: 'sns:leather_strip'
		})).id(`tfg:shaped/${cloth.name}_socks`)

		event.recipes.tfc.damage_inputs_shaped_crafting(
		event.shaped(`tfc_textile:${cloth.name}_socks`, [
			"BCB",
			"A E",
			"D D"
		], {
			A: cloth.material,
			B: '#forge:string',
			C: '#tfc:sewing_needles',
			D: 'sns:leather_strip',
			E: [cloth.hides, '#forge:leather']
		})).id(`tfg:shaped/${cloth.name}_socks_hide`)
	})

	// Animal clothes

	// Cooling

	const cooling_hides = [
		{ animal: "crocodile", material: "tfc_textile:crocodile_leather" },
		{ animal: "lion", material: "tfc_textile:lion_fur" },
		{ animal: "tiger", material: "tfc_textile:tiger_fur" }
	]

	cooling_hides.forEach(hide => {
		event.shaped(`tfc_textile:${hide.animal}_hat`, [
			'ABA',
			'BCB',
			' D '
		], {
			A: '#forge:string',
			B: hide.material,
			C: ['tfcambiental:burlap_cowl', 'tfcambiental:silk_cowl', 'tfc_textile:linen_hat'],
			D: '#tfc:sewing_needles'
		}).keepIngredient('#tfc:sewing_needles').id(`tfg:shaped/${hide.animal}_hat`)

		event.shaped(`tfc_textile:${hide.animal}_shirt`, [
			'ADA',
			'BCB',
			'ABA'
		], {
			A: '#forge:string',
			B: hide.material,
			C: ['tfcambiental:burlap_shirt', 'tfcambiental:silk_shirt', 'tfc_textile:linen_shirt'],
			D: '#tfc:sewing_needles'
		}).keepIngredient('#tfc:sewing_needles').id(`tfg:shaped/${hide.animal}_shirt`)

		event.shaped(`tfc_textile:${hide.animal}_pants`, [
			'ABA',
			'BCB',
			'ADA'
		], {
			A: '#forge:string',
			B: hide.material,
			C: ['tfcambiental:burlap_pants', 'tfcambiental:silk_pants', 'tfc_textile:linen_pants'],
			D: '#tfc:sewing_needles'
		}).keepIngredient('#tfc:sewing_needles').id(`tfg:shaped/${hide.animal}_pants`)

		event.shaped(`tfc_textile:${hide.animal}_boots`, [
			'ACA',
			'ABA',
			'EDE'
		], {
			A: '#forge:string',
			B: hide.material,
			C: ['tfcambiental:burlap_shoes', 'tfcambiental:silk_shoes', 'tfc_textile:linen_socks'],
			D: '#tfc:sewing_needles',
			E: 'sns:leather_strip'
		}).keepIngredient('#tfc:sewing_needles').id(`tfg:shaped/${hide.animal}_boots`)
	})

	// Warming

	const warming_hides = [
		"direwolf",
		"panther",
		"cougar",
		"black_bear",
		"grizzly_bear"
	];

	warming_hides.forEach(hide => {
		event.shaped(`tfc_textile:${hide}_hat`, [
			'ABA',
			'BCB',
			' D '
		], {
			A: '#forge:string',
			B: `tfc_textile:${hide}_fur`,
			C: ['tfcambiental:wool_hat', 'tfc_textile:cotton_hat'],
			D: '#tfc:sewing_needles'
		}).keepIngredient('#tfc:sewing_needles').id(`tfg:shaped/${hide}_hat`)

		event.shaped(`tfc_textile:${hide}_shirt`, [
			'ADA',
			'BCB',
			'ABA'
		], {
			A: '#forge:string',
			B: `tfc_textile:${hide}_fur`,
			C: ['tfcambiental:wool_sweater', 'tfc_textile:cotton_shirt'],
			D: '#tfc:sewing_needles'
		}).keepIngredient('#tfc:sewing_needles').id(`tfg:shaped/${hide}_shirt`)

		event.shaped(`tfc_textile:${hide}_pants`, [
			'ABA',
			'BCB',
			'ADA'
		], {
			A: '#forge:string',
			B: `tfc_textile:${hide}_fur`,
			C: ['tfcambiental:wool_pants', 'tfc_textile:cotton_pants'],
			D: '#tfc:sewing_needles'
		}).keepIngredient('#tfc:sewing_needles').id(`tfg:shaped/${hide}_pants`)

		event.shaped(`tfc_textile:${hide}_boots`, [
			'ACA',
			'ABA',
			'EDE'
		], {
			A: '#forge:string',
			B: `tfc_textile:${hide}_fur`,
			C: ['tfcambiental:wool_boots', 'tfc_textile:cotton_socks'],
			D: '#tfc:sewing_needles',
			E: 'sns:leather_strip'
		}).keepIngredient('#tfc:sewing_needles').id(`tfg:shaped/${hide}_boots`)
	})

	const very_warming_hides = [
		"caribou",
		"sabertooth",
		"polar_bear"
	];

	very_warming_hides.forEach(hide => {
		event.shaped(`tfc_textile:${hide}_hat`, [
			'BEB',
			'FCF',
			'DDD'
		], {
			B: `tfc_textile:${hide}_fur`,
			C: ['tfcambiental:wool_hat', 'tfc_textile:cotton_hat'],
			D: ['#forge:feathers', 'tfc:wool'],
			E: '#tfc:sewing_needles',
			F: 'sns:reinforced_fiber'
		}).keepIngredient('#tfc:sewing_needles').id(`tfg:shaped/${hide}_hat`)

		event.shaped(`tfc_textile:${hide}_shirt`, [
			'DED',
			'DCD',
			'BFB'
		], {
			B: `tfc_textile:${hide}_fur`,
			C: ['tfcambiental:wool_sweater', 'tfc_textile:cotton_shirt'],
			D: ['#forge:feathers', 'tfc:wool'],
			E: '#tfc:sewing_needles',
			F: 'sns:reinforced_fabric'
		}).keepIngredient('#tfc:sewing_needles').id(`tfg:shaped/${hide}_shirt`)

		event.shaped(`tfc_textile:${hide}_pants`, [
			'BFB',
			'DCD',
			'DED'
		], {
			B: `tfc_textile:${hide}_fur`,
			C: ['tfcambiental:wool_pants', 'tfc_textile:cotton_pants'],
			D: ['#forge:feathers', 'tfc:wool'],
			E: '#tfc:sewing_needles',
			F: 'sns:reinforced_fabric'
		}).keepIngredient('#tfc:sewing_needles').id(`tfg:shaped/${hide}_pants`)

		event.shaped(`tfc_textile:${hide}_boots`, [
			'ACA',
			'DBD',
			'FEF'
		], {
			A: '#forge:string',
			B: `tfc_textile:${hide}_fur`,
			C: ['tfcambiental:wool_boots', 'tfc_textile:cotton_socks'],
			D: ['#forge:feathers', 'tfc:wool'],
			E: '#tfc:sewing_needles',
			F: 'sns:bound_leather_strip'
		}).keepIngredient('#tfc:sewing_needles').id(`tfg:shaped/${hide}_boots`)
	})


	// Red elk

	event.shaped(`tfc_textile:red_elk_hat`, [
		'AAA',
		'BCB',
		' DE'
	], {
		A: 'sns:reinforced_fiber',
		B: 'beneath:cursed_hide',
		C: 'tfc_textile:phantom_silk_hat',
		D: ['species:werefang', 'species:ghoul_tongue'],
		E: '#tfc:sewing_needles'
	}).keepIngredient('#tfc:sewing_needles').id(`tfg:shaped/red_elk_hat`)

	event.shaped(`tfc_textile:red_elk_shirt`, [
		'DAD',
		'BCB',
		'AEA'
	], {
		A: 'sns:reinforced_fiber',
		B: 'beneath:cursed_hide',
		C: 'tfc_textile:phantom_silk_shirt',
		D: ['species:werefang', 'species:ghoul_tongue'],
		E: '#tfc:sewing_needles'
	}).keepIngredient('#tfc:sewing_needles').id(`tfg:shaped/red_elk_shirt`)

	event.shaped(`tfc_textile:red_elk_pants`, [
		'AEA',
		'BCB',
		'DAD'
	], {
		A: 'sns:reinforced_fiber',
		B: 'beneath:cursed_hide',
		C: 'tfc_textile:phantom_silk_pants',
		D: ['species:werefang', 'species:ghoul_tongue'],
		E: '#tfc:sewing_needles'
	}).keepIngredient('#tfc:sewing_needles').id(`tfg:shaped/red_elk_pants`)

	event.shaped(`tfc_textile:red_elk_boots`, [
		'ACA',
		'DBD',
		'FEF'
	], {
		A: 'sns:reinforced_fiber',
		B: 'beneath:cursed_hide',
		C: 'tfc_textile:phantom_silk_socks',
		D: ['species:werefang', 'species:ghoul_tongue'],
		E: '#tfc:sewing_needles',
		F: 'sns:bound_leather_strip'
	}).keepIngredient('#tfc:sewing_needles').id(`tfg:shaped/red_elk_boots`)


	// Primitive

	event.shapeless('tfc:large_raw_hide', ['#tfc_textile:animal_furs', '#forge:tools/knives'])
	event.shapeless('tfc:medium_raw_hide', ['species:ghoul_tongue', '#forge:tools/knives'])

	event.shapeless('4x tfc_textile:primitive_insulation', ['tfc:large_raw_hide', '3x tfc:straw'])
		.id('tfg:shapeless/primitive_insulation_large')

	event.shapeless('2x tfc_textile:primitive_insulation', ['tfc:medium_raw_hide', '3x tfc:straw'])
		.id('tfg:shapeless/primitive_insulation_medium')

	event.shapeless('tfc_textile:primitive_insulation', ['tfc:small_raw_hide', '3x tfc:straw'])
		.id('tfg:shapeless/primitive_insulation_small')

	event.recipes.tfc.knapping("tfc_textile:raw_hat", "tfc_textile:raw_hide", [
		"XXXXX",
		"X   X",
		"X   X"
	]).outsideSlotRequired(false).id("tfg:knapping/raw_hat")

	event.recipes.tfc.knapping("tfc_textile:raw_shirt", "tfc_textile:raw_hide", [
		"X   X",
		"XXXXX",
		"XXXXX",
		"XXXXX",
		"XXXXX"
	]).id("tfg:knapping/raw_shirt")

	event.recipes.tfc.knapping("tfc_textile:raw_pants", "tfc_textile:raw_hide", [
		"XXXXX",
		"XXXXX",
		"XX XX",
		"XX XX",
		"XX XX"
	]).id("tfg:knapping/raw_pants")

	event.recipes.tfc.knapping("tfc_textile:raw_socks", "tfc_textile:raw_hide", [
		"XX   ",
		"XX   ",
		"XX   ",
		"XXXX ",
		"XXXXX"
	]).id("tfg:knapping/raw_socks")
}