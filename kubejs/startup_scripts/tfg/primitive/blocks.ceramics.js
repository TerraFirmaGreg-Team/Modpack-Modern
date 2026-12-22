"use strict";




function registerTFGCeramicBlocks(event) {

	event.create(`tfg:roofs/base_roofs/base_top_roof`)
		.model('mcw_tfc_aio:block/top/base_top_roof')
		.displayName('Base Top Roof')
		.soundType('stone')
		.tagBlock('minecraft:mineable/pickaxe')
		.tagItem('mcw_tfc_aio:terracotta_roofs')
		.tagItem('mcw_tfc_aio:roofs')
		.mapColor(`color_orange`)
		.box(0, 0, 0, 16, 8, 16)
		.property(BlockProperties.AGE_3) // stands in for 'part' 
		.property(BlockProperties.WATERLOGGED)
		.property(BlockProperties.NORTH)
		.property(BlockProperties.EAST)
		.property(BlockProperties.SOUTH)
		.property(BlockProperties.WEST)
		
		.defaultState(state => {
			state.set(BlockProperties.WATERLOGGED, false)
			state.set(BlockProperties.AGE_3, 0)
			state.set(BlockProperties.NORTH, false)
			state.set(BlockProperties.EAST, false)
			state.set(BlockProperties.SOUTH, false)
			state.set(BlockProperties.WEST, false)
		})

	global.MINECRAFT_DYE_NAMES.forEach(color => {
		event.create(`tfg:decorative_vase/generated/${color}`, 'cardinal')
			.model(`tfg:block/decorative_vase/loot_vase_${color}`)
			.soundType('decorated_pot')
			.hardness(0.7)
			.tagBlock('minecraft:mineable/pickaxe')
			.mapColor(`color_${color}`)
			.box(2, 0, 2, 14, 20, 14)
			.fullBlock(false)
			.opaque(false)
			.renderType('cutout')

		event.create(`tfg:decorative_vase/${color}`, 'cardinal')
			.model(`tfg:block/decorative_vase/vase_${color}`)
			.soundType('decorated_pot')
			.hardness(0.7)
			.tagBlock('minecraft:mineable/pickaxe')
			.mapColor(`color_${color}`)
			.box(2, 0, 2, 14, 20, 14)
			.fullBlock(false)
			.opaque(false)
			.renderType('cutout')
			.blockEntity(be => {
				be.attach('tfc:inventory', {
					width: 9,
					height: 1,
					size: size => size.isSmallerThan('large')
				})
				be.rightClickOpensInventory()
			})

		event.create(`tfg:decorative_vase/unfired/${color}`, 'cardinal')
			.model(`tfg:block/decorative_vase/vase_unfired_${color}`)
			.soundType('decorated_pot')
			.hardness(0.7)
			.tagBlock('minecraft:mineable/pickaxe')
			.mapColor(`color_${color}`)
			.box(2, 0, 2, 14, 20, 14)
			.fullBlock(false)
			.opaque(false)
			.renderType('cutout')
	})

	event.create('tfg:decorative_vase', 'cardinal')
		.model('tfg:block/decorative_vase/vase')
		.soundType('decorated_pot')
		.hardness(0.7)
		.tagBlock('minecraft:mineable/pickaxe')
		.mapColor(`color_gray`)
		.box(2, 0, 2, 14, 20, 14)
		.fullBlock(false)
		.opaque(false)
		.renderType('cutout')
		.blockEntity(be => {
			be.attach('tfc:inventory', {
				width: 9,
				height: 1,
				size: size => size.isSmallerThan('large')
			})
			be.rightClickOpensInventory()
		})

	event.create('tfg:decorative_vase/unfired', 'cardinal')
		.model('tfg:block/decorative_vase/vase_unfired')
		.soundType('decorated_pot')
		.hardness(0.7)
		.tagBlock('minecraft:mineable/pickaxe')
		.mapColor(`color_gray`)
		.box(2, 0, 2, 14, 20, 14)
		.fullBlock(false)
		.opaque(false)
		.renderType('cutout')

}