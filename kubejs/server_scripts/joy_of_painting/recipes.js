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

	event.shapeless('xercapaint:item_palette',
		['xercapaint:item_palette', 'tfg:chemical_prismatic_dye'])
		.modifyResult((grid, result) => {
			let orig = grid.find(Item.of('xercapaint:item_palette'));
			if (orig.nbt == null) {
				result.nbt = {
					basic: [true, true, true, true, true,
						true, true, true, true, true,
						true, true, true, true, true,
						true]
				}
			}
			else {
				result = result.withNBT(orig.nbt);
				result.nbt.put('basic', 
					[true, true, true, true, true,
						true, true, true, true, true,
						true, true, true, true, true,
						true]);
			}

			return result;
		})
		.id('tfg:shapeless/full_paint_palette')

	const dyes = [
		{ name: 'black', index: 0 },
		{ name: 'red', index: 1 },
		{ name: 'green', index: 2 },
		{ name: 'brown', index: 3 },
		{ name: 'blue', index: 4 },
		{ name: 'purple', index: 5 },
		{ name: 'cyan', index: 6 },
		{ name: 'light_gray', index: 7 },
		{ name: 'gray', index: 8 },
		{ name: 'pink', index: 9 },
		{ name: 'lime', index: 10 },
		{ name: 'yellow', index: 11 },
		{ name: 'light_blue', index: 12 },
		{ name: 'magenta', index: 13 },
		{ name: 'orange', index: 14 },
		{ name: 'white', index: 15 }
	];
	dyes.forEach(dye => {
		event.shapeless('xercapaint:item_palette', ['xercapaint:item_palette', `#forge:dyes/${dye.name}`])
			.modifyResult((grid, result) => {
				let orig = grid.find(Item.of('xercapaint:item_palette'));
				if (orig.nbt == null) {
					result.nbt = {
						basic: [false, false, false, false, false,
							false, false, false, false, false,
							false, false, false, false, false,
							false]
					}
				}
				else {
					result = result.withNBT(orig.nbt);
				}

				result.nbt.basic[dye.index] = true;
				return result;
			})
			.id(`tfg:shapeless/paint_${dye.name}`)
	})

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