"use strict";

TFGServerEvents.dimensionalPowerConsumption(event => {
	event.add("minecraft:overworld", 10000);
	event.add("minecraft:the_nether", 20000);
	event.add("ad_astra:earth_orbit", 20000);
	event.add("ad_astra:moon", 50000);
	event.add("ad_astra:moon_orbit", 50000);
	event.add("ad_astra:mars", 100000);
	event.add("ad_astra:mars_orbit", 100000);
	event.add("ad_astra:venus", 200000);
	event.add("ad_astra:venus_orbit", 200000);
});

// LLM Google Gemini search tool was used to find these because Kubsejs docs sux hard

function linkOf(key, url) {
	return Text.translate(key)
		.aqua()
		.underlined()
		.click(url)
		.hover(Text.translate('tfg.clientmessage.welcome.3'))
}

PlayerEvents.loggedIn(event => {
	event.player.tell(Text.translate('tfg.clientmessage.welcome.1'))
	event.player.tell(Text.translate('tfg.clientmessage.welcome.2',
		linkOf('tfg.clientmessage.link.website', 'https://terrafirmagreg.team'),
		linkOf('tfg.clientmessage.link.field_guide', 'https://wiki.terrafirmagreg.team/modern/field-guide'),
		linkOf('tfg.clientmessage.link.recipe_book', 'https://wiki.terrafirmagreg.team/modern/recipe-book'),
		linkOf('tfg.clientmessage.link.quest_book', 'https://wiki.terrafirmagreg.team/modern/quest-book')
	))

	if (Platform.isLoaded("essentials") || Platform.isLoaded("essential")) {
		event.player.tell(Text.translate('tfg.clientmessage.welcome.essentials.1',
			linkOf('tfg.clientmessage.link.e4mc', 'https://e4mc.link/'),
		))
		event.player.tell(Text.translate('tfg.clientmessage.welcome.essentials.2'));
	}
})

// Vase Sounds
global.MINECRAFT_DYE_NAMES.forEach(color => {
	BlockEvents.rightClicked(event => {
		const { block, server, player } = event
		if (block.id !== `tfg:decorative_vase/${color}`)
			return
		server.runCommandSilent(`playsound tfc:block.quern.drag block ${player.username} ${block.x} ${block.y} ${block.z} 0.3 2.0 0.1`)
	})
});

BlockEvents.rightClicked(event => {
	const { block, server, player } = event
	if (block.id !== 'tfg:decorative_vase')
		return
	server.runCommandSilent(`playsound tfc:block.quern.drag block ${player.username} ${block.x} ${block.y} ${block.z} 0.3 2.0 0.1`)
});
//#endregion


// Swap armor stand modes

BlockEvents.rightClicked(event => {
	let item = event.item
	if (item.id !== 'tfg:armor_stand_arms')
		return

	let mob = event.block[event.facing].createEntity('minecraft:armor_stand')
	mob.mergeNbt('{ShowArms:1b}')
	mob.setPos(mob.x + 0.5, mob.y, mob.z + 0.5)
	mob.setYaw(event.player.yaw + 180)
	mob.spawn()
	if (event.player.isCreative() === false) {
		item.shrink(1)
	}
})

/**
 *
 * @param {Internal.Player} player
 * @returns {Internal.CompoundTag}
 */
function getTFGPersistentDataRoot(player) {
	if (!player.persistentData.contains("tfg:custom_data")) {
		player.persistentData.put("tfg:custom_data", {});
	}
	return player.persistentData.getCompound("tfg:custom_data")
}


// Display messages in chat when GT miners are placed
const TFGConfig = Java.loadClass("su.terrafirmagreg.core.config.TFGConfig");

const miners = [
	'gtceu:hp_steam_miner',
	'gtceu:lv_miner',
	'gtceu:mv_miner',
	'gtceu:hv_miner'
];

miners.forEach(miner => {
	BlockEvents.placed(miner, event => {
		const { level, player } = event;
		if (!player || !level)
			return;

		if (level.dimension === "minecraft:the_nether" && TFGConfig.SERVER.enableBeneathMiningRestrictions.get()) {
			player.tell(Text.translate("tfg.clientmessage.nether_miner_placed", TFGConfig.SERVER.disabledBeneathMiningYLevel.get()));
		}
		else if ((level.dimension === "ad_astra:venus" || level.dimension === "ad_astra:mercury")
			&& TFGConfig.SERVER.enableHotPlanetMiningRestrictions.get()) {
			player.tell(Text.translate("tfg.clientmessage.hot_planet_miner_placed"));
		}
	})
})

// Spawn spiders when an egg sack breaks
BlockEvents.broken("tfg:spider_sac", event => {
	const { block, level } = event

	for (let i = 0; i < 3; i++) {
		let spider = level.createEntity("endermanoverhaul:scarab");
		spider.setPosition(block.x + 0.4 + (i / 5), block.y + 0.4 + (i / 5), block.z + 0.4 + (i / 5))
		spider.spawn();
	}
})

BlockEvents.rightClicked(event => {
	const { server, item, player, block } = event
	if (!item.hasTag('forge:tools/hammers'))
		return;
	if (block.id === 'beneath:crackrack') {
		player.swing()
		const dim = block.level.name.getString();
		server.runCommandSilent(`execute in ${dim} run fill ${block.x} ${block.y} ${block.z} ${block.x} ${block.y} ${block.z} air`)
		server.runCommandSilent(`execute in ${dim} run setblock ${block.x} ${block.y} ${block.z} tfg:crackrack_anvil`);
	}
	else if (block.id === 'minecraft:blackstone') {
		player.swing()
		const dim = block.level.name.getString();
		server.runCommandSilent(`execute in ${dim} run fill ${block.x} ${block.y} ${block.z} ${block.x} ${block.y} ${block.z} air`)
		server.runCommandSilent(`execute in ${dim} run setblock ${block.x} ${block.y} ${block.z} tfg:blackstone_anvil`);
	}
})

/**
 *
 * Re-create the behaviour of roof roof_base_top when adjacent blocks are placed or 
 * are right-clicked with the roofing hammer
 * (the roof_base_top in mcw_tfc_aio is broken so this is a replacement)
 * 
 */
const sides = ['north', 'east', 'south', 'west']

function connect(block) {
	if (block.id != 'tfg:roofs/base_roofs/base_top_roof') 
		return;
	let props = { age: String(block.properties.age) }
	sides.forEach(side => {
		props[side] = String(block[side].id == 'tfg:roofs/base_roofs/base_top_roof')
	})
	block.set('tfg:roofs/base_roofs/base_top_roof', props)
}

function checkAround(event){
	let level = event.level
	let pos = event.block.pos

	event.server.scheduleInTicks(1, () => {
		let block = level.getBlock(pos)
		connect(block)
		sides.forEach(side => connect(level.getBlock(pos)[side]))
	})
}

BlockEvents.rightClicked('tfg:roofs/base_roofs/base_top_roof', event => {
	const { block, item, player, hand } = event
	if (item.id != 'mcw_tfc_aio:roofing_hammer')
		return;

	player.swing(hand, true)

	let props = {
		age: String((Number(block.properties.age) + 1) % 4), 
		north: String(block.properties.north),
		east: String(block.properties.east),
		south: String(block.properties.south),
		west: String(block.properties.west)
	}
	block.set(block.id, props)
})

BlockEvents.placed('tfg:roofs/base_roofs/base_top_roof', checkAround)
BlockEvents.broken('tfg:roofs/base_roofs/base_top_roof', checkAround)
