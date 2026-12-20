"use strict";

function registerTFGWorldGenMercuryDecoBlocks(event) {

	event.create(`betterend:violecite`, 'tfc:raw_rock')
		.soundType('calcite')
		.mapColor('warped_hyphae')
		.requiresTool(true)
		.tagBlock('minecraft:mineable/pickaxe')
		.naturallySupported(false)

	event.create(`betterend:violecite_pillar`)
		.property(BlockProperties.AXIS)
		.placementState((event) => event.set(BlockProperties.AXIS, event.clickedFace.axis))
		.soundType('calcite')
		.mapColor('warped_hyphae')
		.requiresTool(true)
		.tagBlock('minecraft:mineable/pickaxe')

	const violecite = [ 'violecite_bricks', 'violecite_polished', 'violecite_tiles' ];
	violecite.forEach(f => {
		event.create(`betterend:${f}`)
			.soundType('calcite')
			.mapColor('warped_hyphae')
			.requiresTool(true)
			.tagBlock('minecraft:mineable/pickaxe')
	})


	event.create(`betterend:umbralith`, 'tfc:raw_rock')
		.soundType('nether_bricks')
		.mapColor('terracotta_blue')
		.requiresTool(true)
		.tagBlock('minecraft:mineable/pickaxe')
		.naturallySupported(false)

	event.create(`betterend:umbralith_pillar`)
		.property(BlockProperties.AXIS)
		.placementState((event) => event.set(BlockProperties.AXIS, event.clickedFace.axis))
		.soundType('nether_bricks')
		.mapColor('terracotta_blue')
		.requiresTool(true)
		.tagBlock('minecraft:mineable/pickaxe')

	const umbralith = [ 'umbralith_bricks', 'umbralith_polished', 'umbralith_tiles', 'umbralith_chiseled' ];
	umbralith.forEach(f => {
		event.create(`betterend:${f}`)
			.soundType('nether_bricks')
			.mapColor('terracotta_blue')
			.requiresTool(true)
			.tagBlock('minecraft:mineable/pickaxe')
	})

	
	const pallidium = [ 'full', 'heavy', 'thin', 'tiny' ];
	pallidium.forEach(p => {
		event.create(`betterend:pallidium_${p}`)
			.textureAll(`betterend:block/pallidium_${p}_top`)
			.soundType('nether_bricks')
			.mapColor('terracotta_blue')
			.requiresTool(true)
			.tagBlock('minecraft:mineable/pickaxe')
	})
}