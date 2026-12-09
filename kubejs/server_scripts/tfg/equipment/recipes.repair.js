// priority: 0
"use strict";

function registerTFGRepairRecipes(event) {
	const ELECTRIC_TOOLS = ['drill', 'buzzsaw', 'wrench', 'chainsaw', 'wire_cutter', 'screwdriver', 'scythe']
	const MANUAL_TOOLS = ['knife', 'hoe', 'hammer', 'file', 'sword', 'butchery_knife', 'crowbar']
	const ONLY_MANUAL_TOOLS = ['spade', 'pickaxe', 'shovel', 'axe', 'wrench', 'mortar', 'saw', 'screwdriver', 'scythe', 'wire_cutter', 'mining_hammer']
	const ONLY_COLORED_TOOLS = ['buzzsaw']
	const TFC_EQUIPMENT_METAL_GEAR = ['propick', 'chisel', 'mace', 'fishing_rod', 'shears', 'helmet', 'chestplate', 'greaves', 'boots', 'shield', 'javelin']
	const SNS_METALS = ['steel', 'black_steel', 'blue_steel', "red_steel"]

	const LEATHER_REPAIR_GEAR = [
		'tfcambiental:leather_apron',
		'minecraft:leather_helmet',
		'minecraft:leather_chestplate',
		'minecraft:leather_leggings',
		'minecraft:leather_boots',
		'tfcambiental:insulated_leather_hat',
		'tfcambiental:insulated_leather_tunic',
		'tfcambiental:insulated_leather_pants',
		'tfcambiental:insulated_leather_boots'
	]

	const TFC_TEXTILE_TYPES = ['hat', 'shirt', 'pants', 'boots']
	const TFC_TEXTILE_LEATHER_REPAIR = [
		{ animal: 'caribou', repair: ['tfc:wool_cloth', 'tfc_textile:cotton_cloth', 'tfg:polycaprolactam_fabric'] },
		{ animal: 'polar_bear', repair: ['tfc:wool_cloth', 'tfc_textile:cotton_cloth', 'tfg:polycaprolactam_fabric'] },
		{ animal: 'direwolf', repair: ['tfc:wool_cloth', 'tfc_textile:cotton_cloth', 'tfg:polycaprolactam_fabric'] },
		{ animal: 'cougar', repair: ['tfc:wool_cloth', 'tfc_textile:cotton_cloth','tfg:polycaprolactam_fabric'] },
		{ animal: 'panther', repair: ['tfc:wool_cloth', 'tfc_textile:cotton_cloth', 'tfg:polycaprolactam_fabric'] },
		{ animal: 'sabertooth', repair: ['tfc:wool_cloth', 'tfc_textile:cotton_cloth', 'tfg:polycaprolactam_fabric'] },
		{ animal: 'black_bear', repair: ['tfc:wool_cloth', 'tfc_textile:cotton_cloth', 'tfg:polycaprolactam_fabric'] },
		{ animal: 'grizzly_bear', repair: ['tfc:wool_cloth', 'tfc_textile:cotton_cloth', 'tfg:polycaprolactam_fabric'] },
		{ animal: 'tiger', repair: ['tfc:burlap_cloth', 'tfg:linen_cloth', 'tfc:silk_cloth', 'tfg:phantom_silk', 'tfg:polycaprolactam_fabric'] },
		{ animal: 'lion', repair: ['tfc:burlap_cloth', 'tfg:linen_cloth', 'tfc:silk_cloth', 'tfg:phantom_silk', 'tfg:polycaprolactam_fabric'] },
		{ animal: 'crocodile', repair: ['tfc:burlap_cloth', "tfg:linen_cloth", 'tfc:silk_cloth', 'tfg:phantom_silk', 'tfg:polycaprolactam_fabric'] }
	]

	const SPECIAL_REPAIRS = [
		{ item: "grapplemod:grapplinghook", material: "gtceu:repair_kit_wrought_iron" },
		{ item: "species:harpoon", material: "gtceu:repair_kit_bronze" },
		{ item: "species:harpoon", material: "gtceu:repair_kit_black_bronze" },
		{ item: "species:harpoon", material: "gtceu:repair_kit_bismuth_bronze" },
		{ item: "species:harpoon", material: "gtceu:repair_kit_wrought_iron" },

		{ item: "sns:hiking_boots", material: "sns:leather_strip" },

		{ item: "constructionwand:stone_wand", material: "gtceu:repair_kit_copper" },
		{ item: "constructionwand:iron_wand", material: "gtceu:repair_kit_wrought_iron" },
		{ item: "constructionwand:diamond_wand", material: "gtceu:repair_kit_blue_steel" },

		{ item: "tfg:fishing_net/brass", material: "gtceu:brass_bolt" },
		{ item: "tfg:fishing_net/rose_gold", material: "gtceu:rose_gold_bolt" },
		{ item: "tfg:fishing_net/sterling_silver", material: "gtceu:sterling_silver_bolt" },
		{ item: "tfg:fishing_net/invar", material: "gtceu:invar_bolt" },
		{ item: "tfg:fishing_net/tin_alloy", material: "gtceu:tin_alloy_bolt" },
		{ item: "tfg:fishing_net/cupronickel", material: "gtceu:cupronickel_bolt" },
		{ item: "tfg:fishing_net/magnalium", material: "gtceu:magnalium_bolt" },

		{ item: "create:netherite_diving_boots", material: "gtceu:repair_kit_blue_steel" },
		{ item: "create:netherite_diving_helmet", material: "gtceu:repair_kit_blue_steel" },
		{ item: "minecraft:netherite_leggings", material: "gtceu:repair_kit_blue_steel" },
		{ item: "minecraft:netherite_boots", material: "gtceu:repair_kit_blue_steel" },

		{ item: "create:copper_diving_boots", material: "gtceu:repair_kit_copper" },
		{ item: "create:copper_diving_helmet", material: "gtceu:repair_kit_copper" },
		{ item: "create:copper_backtank", material: "gtceu:repair_kit_copper" },

		{ item: "ad_astra:space_helmet", material: "tfg:space_suit_fabric" },
		{ item: "ad_astra:space_suit", material: "tfg:space_suit_fabric" },
		{ item: "ad_astra:space_pants", material: "tfg:space_suit_fabric" },
		{ item: "ad_astra:space_boots", material: "tfg:space_suit_fabric" },

		{ item: "ad_astra:netherite_space_helmet", material: "gtceu:repair_kit_tungsten_carbide" },
		{ item: "ad_astra:netherite_space_suit", material: "gtceu:repair_kit_tungsten_carbide" },
		{ item: "ad_astra:netherite_space_pants", material: "gtceu:repair_kit_tungsten_carbide" },
		{ item: "ad_astra:netherite_space_boots", material: "gtceu:repair_kit_tungsten_carbide" },

		{ item: "ad_astra:netherite_space_helmet", material: "gtceu:repair_kit_ostrum_iodide" },
		{ item: "ad_astra:netherite_space_suit", material: "gtceu:repair_kit_ostrum_iodide" },
		{ item: "ad_astra:netherite_space_pants", material: "gtceu:repair_kit_ostrum_iodide" },
		{ item: "ad_astra:netherite_space_boots", material: "gtceu:repair_kit_ostrum_iodide" },

		{ item: "tfcambiental:wool_hat", material: "tfc:wool_cloth" },
		{ item: "tfcambiental:wool_sweater", material: "tfc:wool_cloth" },
		{ item: "tfcambiental:wool_pants", material: "tfc:wool_cloth" },
		{ item: "tfcambiental:wool_boots", material: "tfc:wool_cloth" },

		{ item: "tfc_textile:linen_hat", material: "tfg:linen_cloth" },
		{ item: "tfc_textile:linen_shirt", material: "tfg:linen_cloth" },
		{ item: "tfc_textile:linen_pants", material: "tfg:linen_cloth" },
		{ item: "tfc_textile:linen_socks", material: "tfg:linen_cloth" },

		{ item: "tfcambiental:burlap_cowl", material: "tfc:burlap_cloth" },
		{ item: "tfcambiental:burlap_shirt", material: "tfc:burlap_cloth" },
		{ item: "tfcambiental:burlap_pants", material: "tfc:burlap_cloth" },
		{ item: "tfcambiental:burlap_shoes", material: "tfc:burlap_cloth" },

		{ item: "tfcambiental:silk_cowl", material: "tfc:silk_cloth" },
		{ item: "tfcambiental:silk_shirt", material: "tfc:silk_cloth" },
		{ item: "tfcambiental:silk_pants", material: "tfc:silk_cloth" },
		{ item: "tfcambiental:silk_shoes", material: "tfc:silk_cloth" },

		{ item: "tfc_textile:cotton_hat", material: "tfc_textile:cotton_cloth" },
		{ item: "tfc_textile:cotton_shirt", material: "tfc_textile:cotton_cloth" },
		{ item: "tfc_textile:cotton_pants", material: "tfc_textile:cotton_cloth" },
		{ item: "tfc_textile:cotton_socks", material: "tfc_textile:cotton_cloth" },

		{ item: "tfc_textile:phantom_silk_hat", material: "tfg:phantom_silk" },
		{ item: "tfc_textile:phantom_silk_shirt", material: "tfg:phantom_silk" },
		{ item: "tfc_textile:phantom_silk_pants", material: "tfg:phantom_silk" },
		{ item: "tfc_textile:phantom_silk_socks", material: "tfg:phantom_silk" },

		{ item: "tfc_textile:red_elk_hat", material: "tfg:phantom_silk" },
		{ item: "tfc_textile:red_elk_shirt", material: "tfg:phantom_silk" },
		{ item: "tfc_textile:red_elk_pants", material: "tfg:phantom_silk" },
		{ item: "tfc_textile:red_elk_boots", material: "tfg:phantom_silk" },
		{ item: "tfc_textile:red_elk_hat", material: "species:ghoul_tongue" },
		{ item: "tfc_textile:red_elk_shirt", material: "species:ghoul_tongue" },
		{ item: "tfc_textile:red_elk_pants", material: "species:ghoul_tongue" },
		{ item: "tfc_textile:red_elk_boots", material: "species:ghoul_tongue" },

		{ item: "hangglider:reinforced_hang_glider", material: "sns:reinforced_fabric" },
		{ item: "minecraft:crossbow", material: "gtceu:repair_kit_wrought_iron" },
		{ item: "species:crankbow", material: "gtceu:repair_kit_wrought_iron" },

		{ item: "aliencraft_kepler:alien_goo_gun", material: "gtceu:repair_kit_hsse" }
	]

	const SPECIAL_TAG_REPAIRS = [
		{ item: "hangglider:hang_glider", tag: "forge:cloth" },
		{ item: "hangglider:reinforced_hang_glider", tag: "tfg:lightweight_cloth" },
		{ item: "minecraft:elytra", tag: "tfg:lightweight_cloth" },
		{ item: "minecraft:bow", tag: "forge:string" }
	]

	repairColoredSteel('gtceu', 'red_steel');
	repairColoredSteel('gtceu', 'blue_steel');

	repairElectricTools('tfg', 'hv', 'boron_carbide');
	repairElectricTools('tfg', 'mv', 'diamond_tipped_mo_50_re');
	repairElectricTools('gtceu', 'iv', 'hsse');
	repairElectricTools('gtceu', 'luv', 'naquadah_alloy');
	repairElectricTools('gtceu', 'luv', 'duranium');
	repairElectricTools('gtceu', 'ev', 'ostrum_iodide');
	repairElectricTools('gtceu', 'ev', 'tungsten_carbide');
	repairElectricTools('gtceu', 'hv', 'ultimet');
	repairElectricTools('gtceu', 'lv', 'blue_steel');
	repairElectricTools('gtceu', 'lv', 'red_steel');
	repairElectricTools('gtceu', 'mv', 'vanadium_steel');

	repairManualTools('tfg', 'boron_carbide');
	repairManualTools('tfg', 'diamond_tipped_mo_50_re');
	repairManualTools('gtceu', 'hsse');
	repairManualTools('gtceu', 'naquadah_alloy');
	repairManualTools('gtceu', 'duranium');
	repairManualTools('gtceu', 'ostrum_iodide');
	repairManualTools('gtceu', 'tungsten_carbide');
	repairManualTools('gtceu', 'ultimet');
	repairManualTools('gtceu', 'blue_steel');
	repairManualTools('gtceu', 'red_steel');
	repairManualTools('gtceu', 'vanadium_steel');
	repairManualTools('gtceu', 'black_bronze');
	repairManualTools('gtceu', 'black_steel');
	repairManualTools('gtceu', 'steel');
	repairManualTools('gtceu', 'wrought_iron');
	repairManualTools('gtceu', 'bronze');
	repairManualTools('gtceu', 'copper');
	repairManualTools('gtceu', 'bismuth_bronze');

	repairOnlyManualTools('gtceu', 'black_bronze');
	repairOnlyManualTools('gtceu', 'black_steel');
	repairOnlyManualTools('gtceu', 'steel');
	repairOnlyManualTools('gtceu', 'wrought_iron');
	repairOnlyManualTools('gtceu', 'bronze');
	repairOnlyManualTools('gtceu', 'copper');
	repairOnlyManualTools('gtceu', 'bismuth_bronze');
	repairOnlyManualTools('gtceu', 'blue_steel');
	repairOnlyManualTools('gtceu', 'red_steel');

	TFC_EQUIPMENT_METAL_GEAR.forEach(gear => {
		global.TFC_EQUIPMENT_METALS.forEach(metal => {
			event.custom({
				type: 'tfg:item_repair',
				pattern: [
					"RH",
				],
				key: {
					R: { item: `gtceu:repair_kit_${metal}` },
					H: { item: `tfc:metal/${gear}/${metal}` },
					// T: { tag: "forge:tools/hammers" }
				},
				repairPercentage: 0.25
			}).id(`tfg:item_repair/${gear}_${metal}`)
		})
	})

	global.TFC_EQUIPMENT_METALS.forEach(metal => {
		event.custom({
			type: 'tfg:item_repair',
			pattern: [
				"RH",
			],
			key: {
				R: { item: `gtceu:repair_kit_${metal}` },
				H: { item: `rnr:metal/mattock/${metal}` },
				// T: { tag: "forge:tools/hammers" }
			},
			repairPercentage: 0.25
		}).id(`tfg:item_repair/${metal}_mattock`)

		event.custom({
			type: 'tfg:item_repair',
			pattern: [
				"RH",
			],
			key: {
				R: { item: `gtceu:repair_kit_${metal}` },
				H: { item: `tfcscraping:metal/scraping_knife/${metal}` },
			},
			repairPercentage: 0.25
		}).id(`tfg:item_repair/${metal}_scraping_knife`)
	})

	// Sacks 'n' Such Repairs
	SNS_METALS.forEach(metal => {
		event.custom({
			type: 'tfg:item_repair',
			pattern: [
				"RH",
			],
			key: {
				R: { item: `gtceu:repair_kit_${metal}` },
				H: { item: `sns:${metal}_toe_hiking_boots` },
				// T: { tag: "forge:tools/hammers" }
			},
			repairPercentage: 0.25
		}).id(`tfg:item_repair/${metal}_hiking_boots`)

		event.custom({
			type: 'tfg:item_repair',
			pattern: [
				"RH",
			],
			key: {
				R: { item: `gtceu:repair_kit_${metal}` },
				H: { item: `sns:metal/horseshoes/${metal}` },
				// T: { tag: "forge:tools/hammers" }
			},
			repairPercentage: 0.25
		}).id(`tfg:item_repair/${metal}_horseshoes`)
	})

	// For Specific Repairs
	SPECIAL_REPAIRS.forEach(repair => {
		event.custom({
			type: 'tfg:item_repair',
			pattern: [
				"RH",
			],
			key: {
				R: { item: `${repair.material}` },
				H: { item: `${repair.item}` },
				// T: { tag: "forge:tools/hammers" }
			},
			repairPercentage: 0.25
		}).id(`tfg:item_repair/${global.linuxUnfucker(repair.item)}_${global.linuxUnfucker(repair.material)}`)
	})
	
	SPECIAL_TAG_REPAIRS.forEach(repair => {
		event.custom({
			type: 'tfg:item_repair',
			pattern: [
				"RH",
			],
			key: {
				R: { tag: repair.tag },
				H: { item: repair.item },
				// T: { tag: "forge:tools/hammers" }
			},
			repairPercentage: 0.25
		}).id(`tfg:item_repair/${global.linuxUnfucker(repair.item)}_tag`)
	})

	// Simpler Leather Gear
	LEATHER_REPAIR_GEAR.forEach(gear => {
		event.custom({
			type: 'tfg:item_repair',
			pattern: [
				"RH",
			],
			key: {
				R: { item: `sns:leather_strip` },
				H: { item: `${gear}` },
				// T: { tag: "forge:tools/hammers" }
			},
			repairPercentage: 0.25
		}).id(`tfg:item_repair/${global.linuxUnfucker(gear)}`)
	})

	// TFC Textile Leather Clothes
	TFC_TEXTILE_LEATHER_REPAIR.forEach(item => {
		item.repair.forEach(repair => {
			TFC_TEXTILE_TYPES.forEach(type => {
				event.custom({
					type: 'tfg:item_repair',
					pattern: [
						"RH",
					],
					key: {
						R: { item: repair },
						H: { item: `tfc_textile:${item.animal}_${type}` },
						// T: { tag: "forge:tools/hammers" }
					},
					repairPercentage: 0.25
				}).id(`tfg:item_repair/${item.animal}_${type}_${global.linuxUnfucker(repair)}`)
			})
		})
	})

	// Tongs
	global.TFC_METALS.forEach(metal => {
		if (metal === "cast_iron" || metal === "red_steel" || metal === "blue_steel")
			return;

		event.custom({
			type: 'tfg:item_repair',
			pattern: [
				"RH",
			],
			key: {
				R: { tag: `forge:rods/${metal}` },
				H: { item: `tfchotornot:tongs/${metal}` },
				// T: { tag: "forge:tools/hammers" }
			},
			repairPercentage: 0.5
		}).id(`tfg:item_repair/${metal}_rod_tongs`)

		let repairKit = Item.of(`gtceu:repair_kit_${metal}`);
		if (!repairKit.isEmpty()) {
			event.custom({
				type: 'tfg:item_repair',
				pattern: [
					"RH",
				],
				key: {
					R: repairKit,
					H: { item: `tfchotornot:tongs/${metal}` },
					// T: { tag: "forge:tools/hammers" }
				},
				repairPercentage: 0.25
			}).id(`tfg:item_repair/${metal}_tongs`)
		}
	})

	function repairColoredSteel(namespace, material) {
		ONLY_COLORED_TOOLS.forEach(tool => {
			event.custom({
				type: 'tfg:item_repair',
				pattern: [
					"RH",
				],
				key: {
					R: { item: `${namespace}:repair_kit_${material}` },
					H: { item: `${namespace}:${material}_${tool}` },
					// T: { tag: "forge:tools/hammers" }
				},
				repairPercentage: 0.25
			}).id(`tfg:item_repair/${material}_${tool}`)
		})
	}

	function repairElectricTools(namespace, tierMaterial, repairKitMaterial) {
		ELECTRIC_TOOLS.forEach(tool => {
			if (tool === 'buzzsaw' && (repairKitMaterial === 'red_steel' || repairKitMaterial === 'blue_steel'))
				return

			event.custom({
				type: 'tfg:item_repair',
				pattern: [
					"RH",
				],
				key: {
					R: { item: `${namespace}:repair_kit_${repairKitMaterial}` },
					H: { item: `${namespace}:${tierMaterial}_${repairKitMaterial}_${tool}` },
					// T: { tag: "forge:tools/hammers" }
				},
				repairPercentage: 0.25
			}).id(`tfg:item_repair/${tierMaterial}_${repairKitMaterial}_${tool}`)
		})
	}

	function repairManualTools(namespace, material) {
		MANUAL_TOOLS.forEach(tool => {
			event.custom({
				type: 'tfg:item_repair',
				pattern: [
					"RH",
				],
				key: {
					R: { item: `${namespace}:repair_kit_${material}` },
					H: { item: `${namespace}:${material}_${tool}` },
					// T: { tag: "forge:tools/hammers" }
				},
				repairPercentage: 0.25
			}).id(`tfg:item_repair/${material}_${tool}`)
		})
	}

	function repairOnlyManualTools(namespace, material) {
		ONLY_MANUAL_TOOLS.forEach(tool => {
			if (tool === 'mortar' && (material === 'copper' || material === 'red_steel' || material === 'blue_steel'))
				return

			event.custom({
				type: 'tfg:item_repair',
				pattern: [
					"RH",
				],
				key: {
					R: { item: `${namespace}:repair_kit_${material}` },
					H: { item: `${namespace}:${material}_${tool}` },
					// T: { tag: "forge:tools/hammers" }
				},
				repairPercentage: 0.25
			}).id(`tfg:item_repair/${material}_${tool}`)
		})
	}

	// Generate recipe for Repair Kit

	forEachMaterial(material => {
		if (!material.hasProperty(PropertyKey.TOOL))
			return;

		var unfiredKit = ChemicalHelper.get(TFGTagPrefix.unfiredRepairKit, material, 1);
		var firedKit = ChemicalHelper.get(TFGTagPrefix.repairKit, material, 1);

		if (unfiredKit.isEmpty() || firedKit.isEmpty())
			return;

		let materialInput = ChemicalHelper.get(material == GTMaterials.get('tfg:diamond_tipped_mo_50_re')
			? TagPrefix.ingot : TagPrefix.dust, material, 1);

		event.shapeless(unfiredKit.withCount(16), [
			'gtceu:brick_wooden_form',
			'#tfg:stone_dusts',
			'tfc:ceramic/unfired_brick',
			materialInput
		]).id(`tfg:shapeless/unfired_repair_kit_${material.getName()}`)

		event.recipes.gtceu.forming_press(`tfg:unfired_repair_kit_${material.getName()}`)
			.notConsumable('gtceu:ingot_casting_mold')
			.itemInputs(
				'#tfg:stone_dusts',
				['minecraft:clay_ball', 'tfc:ceramic/unfired_brick'],
				materialInput)
			.itemOutputs(unfiredKit.withCount(16))
			.duration(20 * 5)
			.EUt(GTValues.VHA[GTValues.LV])

		event.smelting(firedKit, unfiredKit)
			.id(`tfg:smelting/repair_kit_${material.getName()}`)

		if (material.hasProperty(TFGPropertyKey.TFC_PROPERTY)) {
			event.recipes.tfc.heating(unfiredKit, 1399)
				.resultItem(firedKit)
				.id(`tfg:heating/repair_kit_${material.getName()}`)
		}
	})
}
