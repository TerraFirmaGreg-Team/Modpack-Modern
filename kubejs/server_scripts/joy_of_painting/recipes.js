// priority: 0
"use strict";

function registerJoyOfPaintingRecipes(event) {

	event.remove({ id: 'xercapaint:item_palette' })

	event.shaped('xercapaint:item_palette', [
		'AC',
		'BD'
	], {
		A: '#forge:tools/saws',
		B: '#tfc:lumber',
		C: '#forge:tools/knives',
		D: 'minecraft:brush'
	}).id('tfg:shaped/paint_palette')

	event.shapeless(Item.of('xercapaint:item_palette', '{basic:[B;1B,1B,1B,1B,1B,1B,1B,1B,1B,1B,1B,1B,1B,1B,1B,1B]}'),
		['xercapaint:item_palette', 'tfg:chemical_prismatic_dye'])
		.id('tfg:shapeless/full_paint_palette')


	event.replaceInput({ id: 'xercapaint:item_canvas_glass' }, 'minecraft:glass_pane', '#forge:glass_panes');
	event.replaceInput({ mod: 'xercapaint' }, 'minecraft:stick', '#forge:rods/wooden');

	event.shaped('xercapaint:item_canvas', [
		'AAA',
		'ABA',
		'AAA'
	], {
		A: '#forge:rods/wooden',
		B: '#forge:cloth'
	}).id('tfg:shaped/paint_canvas_from_cloth')

}