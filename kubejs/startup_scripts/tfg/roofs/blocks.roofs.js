"use strict";

function registerTFGRoofBlocks(event) {
    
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
			state.set(BlockProperties.WATERLOGGED, false) // default is 'basic' aka age 0
			state.set(BlockProperties.AGE_3, 0) // default is 'basic' aka age 0
			state.set(BlockProperties.NORTH, false)
			state.set(BlockProperties.EAST, false)
			state.set(BlockProperties.SOUTH, false)
			state.set(BlockProperties.WEST, false)
		})

}