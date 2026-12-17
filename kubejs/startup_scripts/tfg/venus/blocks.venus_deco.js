"use strict";

function registerTFGWorldGenVenusDecoBlocks(event) {

	// Particle emitters

	event.create('tfg:geyser_source', 'tfg:particle_emitter_decoration')
		.soundType('dripstone_block')
		.mapColor('color_white')
		.box(3, 0, 3, 13, 10, 13)
		.resistance(6)
		.hardness(1.5)
		.noDrops()
		.particles(a => a
			.range(0.3, 1, 0.3)
			.velocity(0, 0.1, 0)
			.particle('tfg:geyser_poof')
			.count(5)
			.forced(false));

	event.create('tfg:geyser_source_small', 'tfg:particle_emitter_decoration')
		.soundType('dripstone_block')
		.mapColor('color_white')
		.box(3, 0, 3, 13, 10, 13)
		.resistance(6)
		.hardness(1.5)
		.noDrops()
		.particles(a => a
			.range(0.3, 1, 0.3)
			.velocity(0, 0.05, 0)
			.particle('tfg:geyser_poof')
			.count(2)
			.forced(false));

	event.create('tfg:smoker_source', 'tfg:particle_emitter_decoration')
		.soundType('dripstone_block')
		.mapColor('color_gray')
		.box(3, 0, 3, 13, 10, 13)
		.resistance(6)
		.hardness(1.5)
		.tagBlock('tfcambiental:warm_stuff')
		.noDrops()
		.particles(a => a
			.range(0.3, 1, 0.3)
			.velocity(0, 0.05, 0)
			.particle('tfc:smoke_2')
			.count(1)
			.forced(false));

	event.create('tfg:lava_source', 'tfg:particle_emitter_decoration')
		.soundType('dripstone_block')
		.mapColor('color_black')
		.box(3, 0, 3, 13, 10, 13)
		.resistance(6)
		.hardness(1.5)
		.tagBlock('tfcambiental:warm_stuff')
		.noDrops()
		.particles(a => a
			.range(0.3, 0.5, 0.3)
			.velocity(0, 0, 0)
			.particle('minecraft:lava')
			.count(1)
			.forced(false));
			
	event.create('betterend:sulphur_crystal', 'tfg:particle_emitter_decoration')
		.soundType('deepslate')
		.mapColor('gold')
		.noDrops()
		.box(3, 0, 3, 13, 6, 13)
		.effect('minecraft:nausea')
		.particles(a => a
			.range(1.0, 0.2, 1.0)
			.velocity(0, 0.07, 0)
			.particle('tfg:noxious_gas')
			.count(1)
			.forced(false));
			
	event.create('betterend:hydrothermal_vent', 'tfg:particle_emitter_decoration')
		.soundType('dripstone_block')
		.mapColor('dirt')
		.requiresTool(true)
		.tagBlock('minecraft:mineable/pickaxe')
		.opaque(false)
		.fullBlock(false)
		.noDrops()
		.box(1, 0, 1, 15, 16, 15)
		.notSolid()
		.particles(a => a
			.range(0.3, 1, 0.3)
			.velocity(0, 0.1, 0)
			.particle('tfg:large_smoke')
			.count(2)
			.forced(false));

	event.create('tfg:haze_emitter', 'tfg:particle_emitter')
		.soundType('dripstone_block')
		.mapColor('none')
		.requiresTool(false)
		.noDrops()
		.noItem()
		.hardness(0.1)
		.box(0, 0, 0, 16, 1, 16)
		.particles(a => a
			.range(2, 2.0, 2)
			.particle('tfg:flat_haze')
			.forced(true))
		.emitDelay(2000)
		.hasTicker(true);

	event.create('tfg:heat_emitter', 'tfg:particle_emitter')
		.soundType('dripstone_block')
		.mapColor('none')
		.requiresTool(false)
		.noDrops()
		.noItem()
		.hardness(0.1)
		.box(0, 0, 0, 16, 1, 16)
		.particles(a => a
			.range(5, 5.0, 5)
			.particle('tfg:heat_haze')
			.forced(true))
		.emitDelay(2000)
		.hasTicker(true);

	//Geyserite

	event.create('tfg:rock/raw/geyserite', 'tfc:raw_rock')
		.textureAll('tfg:block/planets/venus/geyserite')
		.rockTypeTooltip(Text.translatable('tooltip.tfg.sedimentary'))
		.naturallySupported(true)
		.mapColor('quartz')
		.sedimentary()
		.soundType('dripstone_block')
		.requiresTool(true)
		.hardness(0.8)
		.resistance(0.8)
		.tagBlock('minecraft:mineable/pickaxe')

	event.create('tfg:rock/spike/geyserite', 'tfc:rock_spike')
		.textureAll('tfg:block/planets/venus/geyserite')
		.soundType('dripstone_block')
		.mapColor('quartz')
		.hardness(0.8)
		.resistance(0.8)
		.requiresTool(true)
		.tagBlock('minecraft:mineable/pickaxe')


	//Stromatolite

	event.create('tfg:rock/raw/stromatolite', 'tfc:raw_rock')
		.textureAll('tfg:block/planets/venus/stromatolite_spike')
		.model('tfg:block/rock/stromatolite_block')
		.rockTypeTooltip(Text.translatable('tooltip.tfg.sedimentary'))
		.naturallySupported(true)
		.sedimentary()
		.renderType('cutout')
		.soundType('dripstone_block')
		.requiresTool(true)
		.hardness(0.8)
		.resistance(0.8)
		.tagBlock('minecraft:mineable/pickaxe')

	event.create('tfg:rock/spike/stromatolite', 'tfc:rock_spike')
		.textureAll('tfg:block/planets/venus/stromatolite_spike')
		.soundType('dripstone_block')
		.hardness(0.8)
		.resistance(0.8)
		.requiresTool(true)
		.tagBlock('minecraft:mineable/pickaxe')

	event.create('tfg:stromatolite_cluster_small', 'tfg:decorative_plant')
		.soundType('dripstone_block')
		.mapColor('color_brown')
		.box(3, 0, 3, 13, 6, 13)

	event.create('tfg:stromatolite_cluster_medium', 'tfg:decorative_plant')
		.soundType('dripstone_block')
		.mapColor('color_brown')
		.box(3, 0, 3, 13, 14, 13)
		

	event.create('tfg:tall_stromatolite')
		.soundType('basalt')
		.mapColor('podzol')
		.requiresTool(true)
		.tagBlock('minecraft:mineable/pickaxe')

	event.create('tfg:tall_stromatolite_cyanobacteria')
		.soundType('basalt')
		.mapColor('podzol')
		.requiresTool(true)
		.tagBlock('minecraft:mineable/pickaxe')

	// Other deco blocks
	
	event.create('tfg:huge_salt')
		.fullBlock(true)
		.soundType('amethyst')
		.mapColor('quartz')
		.textureAll('tfg:block/huge_salt')
		.requiresTool(true)
		.tagBlock('minecraft:mineable/pickaxe')
		.tagBlock('tfc:mineable_with_glass_saw')
		.defaultTranslucent()



	// Some more stone blocks from better end, for variety's sake

	event.create('betterend:silk_moth_nest')
		.fullBlock(true)
		.soundType('lily_pad')
		.mapColor('wool')
		.requiresTool(true)
		.tagBlock('minecraft:mineable/axe')
	event.create('betterend:silk_moth_nest_holes')
		.fullBlock(true)
		.soundType('lily_pad')
		.mapColor('wool')
		.requiresTool(true)
		.tagBlock('minecraft:mineable/axe')
	event.create('betterend:silk_moth_nest_filled')
		.fullBlock(true)
		.soundType('lily_pad')
		.mapColor('wool')
		.requiresTool(true)
		.tagBlock('minecraft:mineable/axe')

	event.create('betterend:tube_worm', 'tfg:attached_decorative_plant')
		.soundType('nether_wart')
		.mapColor('terracotta_white')
		.tagBlock('minecraft:replaceable')
		.tagBlock('tfg:do_not_destroy_in_space')

	event.create('betterend:lucernia_bark')
		.soundType('netherrack')
		.mapColor('podzol')
		.requiresTool(true)
		.tagBlock('minecraft:mineable/pickaxe')
	event.create('betterend:lucernia_bark_spike', 'tfc:rock_spike')
		.soundType('netherrack')
		.mapColor('podzol')
		.requiresTool(true)
		.tagBlock('minecraft:mineable/pickaxe')
		.noDrops()

	event.create(`betterend:flavolite`, 'tfc:raw_rock')
		.soundType('deepslate')
		.mapColor('sand')
		.requiresTool(true)
		.tagBlock('minecraft:mineable/pickaxe')
		.naturallySupported(false)

	event.create(`betterend:flavolite_pillar`)
		.property(BlockProperties.AXIS)
		.placementState((event) => event.set(BlockProperties.AXIS, event.clickedFace.axis))
		.soundType('netherrack')
		.mapColor('sand')
		.requiresTool(true)
		.tagBlock('minecraft:mineable/pickaxe')

	const flavolite = [ 'flavolite_bricks', 'flavolite_polished', 'flavolite_tiles' ];
	flavolite.forEach(f => {
		event.create(`betterend:${f}`)
			.soundType('deepslate')
			.mapColor('sand')
			.requiresTool(true)
			.tagBlock('minecraft:mineable/pickaxe')
	})


	event.create(`betterend:sandy_jadestone`, 'tfc:raw_rock')
		.soundType('stone')
		.mapColor('grass')
		.requiresTool(true)
		.tagBlock('minecraft:mineable/pickaxe')
		.naturallySupported(false)

	event.create(`betterend:sandy_jadestone_pillar`)
		.property(BlockProperties.AXIS)
		.placementState((event) => event.set(BlockProperties.AXIS, event.clickedFace.axis))
		.soundType('stone')
		.mapColor('grass')
		.requiresTool(true)
		.tagBlock('minecraft:mineable/pickaxe')

	const jadestone = [ 'sandy_jadestone_bricks', 'sandy_jadestone_polished', 'sandy_jadestone_tiles' ];
	jadestone.forEach(j => {
		event.create(`betterend:${j}`)
			.soundType('stone')
			.mapColor('grass')
			.requiresTool(true)
			.tagBlock('minecraft:mineable/pickaxe')
	})

	event.create(`betterend:sulphuric_rock_pillar`)
		.placementState((event) => event.set(BlockProperties.AXIS, event.clickedFace.axis))
		.property(BlockProperties.AXIS)
		.soundType('dripstone_block')
		.mapColor('terracotta_light_gray')
		.requiresTool(true)
		.tagBlock('minecraft:mineable/pickaxe')

	const sulphuric_rock = [ 'sulphuric_rock', 'sulphuric_rock_bricks', 'sulphuric_rock_polished', 'sulphuric_rock_tiles' ];
	sulphuric_rock.forEach(s => {
		event.create(`betterend:${s}`)
			.soundType('dripstone_block')
			.mapColor('terracotta_light_gray')
			.requiresTool(true)
			.tagBlock('minecraft:mineable/pickaxe')
	})


	// Plants

	event.create('betterend:hydralux_sapling', 'tfg:decorative_plant')
		.soundType('nether_wart')
		.mapColor('green_terracotta')
		.box(2, 0, 2, 14, 13, 14)
		.tagBlock('tfg:do_not_destroy_in_space')

	event.create('betterend:hydralux_small', 'tfg:tall_decorative_plant')
		.height(4)
		.soundType('nether_wart')
		.mapColor('green_terracotta')
		.speedFactor(0.5)
		.box(3, 0, 3, 13, 16, 13)
		.tagBoth('tfg:venus_plants')
		.tagBlock('tfg:do_not_destroy_in_space')

	event.create('betterend:hydralux_large', 'tfg:tall_decorative_plant')
		.height(4)
		.soundType('nether_wart')
		.mapColor('green_terracotta')
		.speedFactor(0.5)
		.box(3, 0, 3, 13, 16, 13)
		.tagBoth('tfg:venus_plants')
		.tagBlock('tfg:do_not_destroy_in_space')

	createPlant(event, "shadow_plant", "venus")
		.box(3, 0, 3, 13, 10, 13)

	event.create('betterend:twisted_vine', 'tfg:tall_decorative_plant')
		.height(3)
		.soundType('crop')
		.mapColor('none')
		.speedFactor(0.5)
		.box(3, 0, 3, 13, 16, 13)
		.tagBoth('tfg:venus_plants')
		.tagBlock('tfg:do_not_destroy_in_space')

	event.create('tfg:tall_fused_pillar', 'tfg:tall_decorative_plant')
		.height(2)
		.soundType('dripstone_block')
		.mapColor('yellow_terracotta')
		.renderType('cutout')
		.speedFactor(0.5)
		.box(4, 0, 4, 12, 16, 12);

	event.create('tfg:short_fused_pillar', 'tfg:decorative_plant')
		.soundType('dripstone_block')
		.mapColor('yellow_terracotta')
		.renderType('cutout')
		.speedFactor(0.5)
		.box(4, 0, 4, 12, 16, 12);

	event.create('tfg:ink_light', 'tfg:tall_decorative_plant')
		.height(4)
		.speedFactor(0.7)
		.soundType('moss')
		.mapColor('color_black')
		.box(3, 0, 3, 13, 16, 13)
		.tagItem('tfg:venus_plants')
		.tagBlock('tfg:do_not_destroy_in_space')

	event.create('tfg:slurry_slime_mold', 'tfg:floating_decorative_plant')
		.soundType('honey_block')
		.defaultTranslucent()
		.xz_offset(false)
		.box(0, 0, 0, 16, 2, 16)
		.mapColor('color_light_blue')
		.tagBlock('tfg:do_not_destroy_in_space')
		.tagBlock('minecraft:replaceable')

	event.create('tfg:floating_fumarole_colony', 'tfg:floating_decorative_plant')
		.soundType('honey_block')
		.defaultTranslucent()
		.xz_offset(false)
		.box(0, 0, 0, 16, 2, 16)
		.mapColor('color_light_blue')
		.tagBlock('tfg:do_not_destroy_in_space')
		.tagBlock('minecraft:replaceable')
}