"use strict";

function registerTFGRoofRecipes(event) {

	event.shaped(`2x tfg:roofs/base_roofs/base_top_roof`, [
		' B ',
		'A A',
		'   '
	], {
		A: 'minecraft:terracotta',
		B: '#tfc:lumber'
	}).id('tfg:shaped/roofs/base_roofs/base_top_roof')

	event.stonecutting(`tfg:roofs/base_roofs/base_top_roof`, `minecraft:terracotta`)
		.id(`tfg:stonecutting/terracotta_to_base_top_roof`)

}