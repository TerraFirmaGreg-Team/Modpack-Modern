// priority: 0
"use strict";

function registerTFCAmbientalRecipes(event) {

	event.shaped('tfcambiental:house_tester', [
        "LX",
        "XL"
	], {
		X: '#forge:feathers',
		L: '#tfc:lumber'
	}).id('tfg:shaped/house_tester')


	// Clothes
	const clothes = [
		{ name: 'silk', material: 'tfc:silk_cloth', parts: ['cowl', 'shirt', 'pants', 'shoes' ], hides: '#tfc_textile:cooling_animal_furs' },
		{ name: 'wool', material: 'tfc:wool_cloth', parts: ['hat', 'sweater', 'pants', 'boots' ], hides: '#tfc_textile:warming_animal_furs' },
		{ name: 'burlap', material: 'tfc:burlap_cloth', parts: ['cowl', 'shirt', 'pants', 'shoes' ], hides: '#tfc_textile:cooling_animal_furs' }
	]
	
	clothes.forEach(cloth => {
		event.recipes.tfc.damage_inputs_shaped_crafting(
		event.shaped(`tfcambiental:${cloth.name}_${cloth.parts[0]}`, [
			"AAA",
			"BBB",
			" C "
		], {
			A: cloth.material,
			B: '#forge:string',
			C: '#tfc:sewing_needles'
		})).id(`tfg:shaped/${cloth.name}_${cloth.parts[0]}`)
		
		event.recipes.tfc.damage_inputs_shaped_crafting(
		event.shaped(`tfcambiental:${cloth.name}_${cloth.parts[0]}`, [
			"ADA",
			"BBB",
			" C "
		], {
			A: cloth.material,
			B: '#forge:string',
			C: '#tfc:sewing_needles',
			D: [cloth.hides, '#forge:leather']
		})).id(`tfg:shaped/${cloth.name}_${cloth.parts[0]}_hide`)

		event.recipes.tfc.damage_inputs_shaped_crafting(
		event.shaped(`tfcambiental:${cloth.name}_${cloth.parts[1]}`, [
			"BCB",
			"ABA",
			"AAA"
		], {
			A: cloth.material,
			B: '#forge:string',
			C: '#tfc:sewing_needles'
		})).id(`tfg:shaped/${cloth.name}_${cloth.parts[1]}`)

		event.recipes.tfc.damage_inputs_shaped_crafting(
		event.shaped(`tfcambiental:${cloth.name}_${cloth.parts[1]}`, [
			"BCB",
			"ABA",
			"DAD"
		], {
			A: cloth.material,
			B: '#forge:string',
			C: '#tfc:sewing_needles',
			D: [cloth.hides, '#forge:leather']
		})).id(`tfg:shaped/${cloth.name}_${cloth.parts[1]}_hide`)

		event.recipes.tfc.damage_inputs_shaped_crafting(
		event.shaped(`tfcambiental:${cloth.name}_${cloth.parts[2]}`, [
			"BBB",
			"ACA",
			"A A"
		], {
			A: cloth.material,
			B: '#forge:string',
			C: '#tfc:sewing_needles'
		})).id(`tfg:shaped/${cloth.name}_${cloth.parts[2]}`)

		event.recipes.tfc.damage_inputs_shaped_crafting(
		event.shaped(`tfcambiental:${cloth.name}_${cloth.parts[2]}`, [
			"BBB",
			"DCD",
			"A A"
		], {
			A: cloth.material,
			B: '#forge:string',
			C: '#tfc:sewing_needles',
			D: [cloth.hides, '#forge:leather']
		})).id(`tfg:shaped/${cloth.name}_${cloth.parts[2]}_hide`)

		event.recipes.tfc.damage_inputs_shaped_crafting(
		event.shaped(`tfcambiental:${cloth.name}_${cloth.parts[3]}`, [
			"BCB",
			"A A",
			"D D"
		], {
			A: cloth.material,
			B: '#forge:string',
			C: '#tfc:sewing_needles',
			D: 'sns:leather_strip'
		})).id(`tfg:shaped/${cloth.name}_${cloth.parts[3]}`)

		event.recipes.tfc.damage_inputs_shaped_crafting(
		event.shaped(`tfcambiental:${cloth.name}_${cloth.parts[3]}`, [
			"BCB",
			"A E",
			"D D"
		], {
			A: cloth.material,
			B: '#forge:string',
			C: '#tfc:sewing_needles',
			D: 'sns:leather_strip',
			E: [cloth.hides, '#forge:leather']
		})).id(`tfg:shaped/${cloth.name}_${cloth.parts[3]}_hide`)
	})

	// Insulated leather

	event.shaped("tfcambiental:insulated_leather_tunic", [
		'BBB',
		'BAB',
		'BBB'
	], {
		A: "minecraft:leather_chestplate",
		B: ['#forge:feathers', 'tfc:wool']
	}).id('tfg:shaped/insulated_leather_tunic')

	event.shaped("tfcambiental:insulated_leather_hat", [
		'BBB',
		'BAB',
		'BBB'
	], {
		A: "minecraft:leather_helmet",
		B: ['#forge:feathers', 'tfc:wool']
	}).id('tfg:shaped/insulated_leather_hat')

	event.shaped("tfcambiental:insulated_leather_pants", [
		'BBB',
		'BAB',
		'BBB'
	], {
		A: "minecraft:leather_leggings",
		B: ['#forge:feathers', 'tfc:wool']
	}).id('tfg:shaped/insulated_leather_pants')

	event.shaped("tfcambiental:insulated_leather_boots", [
		'BBB',
		'BAB',
		'BBB'
	], {
		A: "minecraft:leather_boots",
		B: ['#forge:feathers', 'tfc:wool']
	}).id('tfg:shaped/insulated_leather_boots')


	// Apron

	event.recipes.tfc.knapping("tfcambiental:leather_apron", "tfc:leather", [
        "XXXXX",
        " XXX ",
        " XXX ",
        " XXX ",
        "  X  "
	]).id("tfg:knapping/leather_apron")
}