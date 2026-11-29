"use strict";

/**
 * @param {Internal.ItemTooltipEventJS} event 
 */
const registerTooltips = (event) => {

	registerCropTooltips(event);

	//Your IDE may say that "item" and "advanced" are never used, but they are required! So dont remove them <3

	event.addAdvanced(['minecraft:name_tag'], (item, advanced, text) => {
		text.add(1, Text.translate('tfg.tooltip.nametag'))
	})
	event.addAdvanced(['firmalife:bucket/yeast_starter'], (item, advanced, text) => {
		text.add(1, Text.translate('tfg.tooltip.yeast_starter'))
	})
	event.addAdvanced(['firmalife:beehive'], (item, advanced, text) => {
		text.add(1, Text.translate('tfg.tooltip.beehive'))
	})
	event.addAdvanced(['create:blaze_burner'], (item, advanced, text) => {
		text.add(1, Text.translate('tfg.tooltip.blaze_burner'))
	})
	event.addAdvanced(['tfg:antipoison_pill'], (item, advanced, text) => {
		text.add(1, Text.translate('tfg.tooltip.antipoison_pill'))
	})
	event.addAdvanced(['tfg:antipoison_tablet'], (item, advanced, text) => {
		text.add(1, Text.translate('tfg.tooltip.antipoison_tablet'))
	})
	event.addAdvanced(['tfg:polycaprolactam_fabric'], (item, advanced, text) => {
		text.add(1, Text.translate('tfg.tooltip.polycaprolactam'))
	})
	event.addAdvanced(['#forge:repair_kit_materials'], (item, advanced, text) => {
		text.add(1, Text.translate('tfg.tooltip.repair_kits'))
	})
	event.addAdvanced(['minecraft:shield'], (item, advanced, text) => {
		text.add(1, Text.translate('tfg.tooltip.wooden_shield'))
	})
	event.addAdvanced(['minecraft:campfire'], (item, advanced, text) => {
		text.add(1, Text.translate('tfg.tooltip.campfire'))
	})

	//#region Multiblock Controler Tooltip

	event.addAdvanced(['tfg:electric_greenhouse'], (item, advanced, text) => {
		text.add(1, Text.translate('tfg.tooltip.machine.electric_greenhouse_1'));
		text.add(2, Text.translate('tfg.tooltip.machine.electric_greenhouse_2'));
		text.add(3, Text.translate('tfg.tooltip.machine.customize_greenhouse'));
		text.add(4, Text.translate('tfg.tooltip.machine.two_energy_hatches'));
	})
	event.addAdvanced(['tfg:growth_chamber'], (item, advanced, text) => {
		text.add(1, Text.translate('tfg.tooltip.machine.growth_chamber_1'));
		text.add(2, Text.translate('tfg.tooltip.machine.growth_chamber_2'));
		text.add(3, Text.translate('tfg.tooltip.machine.two_energy_hatches'));
	})
	event.addAdvanced(['tfg:evaporation_tower'], (item, advanced, text) => {
		text.add(1, Text.translate('tfg.tooltip.machine.evaporation_tower_1'));
		text.add(2, Text.translate('tfg.tooltip.machine.evaporation_tower_2'));
		text.add(3, Text.translate('tfg.tooltip.machine.two_energy_hatches'));
	})
	event.addAdvanced(['tfg:bioreactor'], (item, advanced, text) => {
		text.add(1, Text.translate('tfg.tooltip.machine.bioreactor_1'));
		text.add(2, Text.translate('tfg.tooltip.machine.bioreactor_2'));
		text.add(3, Text.translate('tfg.tooltip.machine.two_energy_hatches'));
	})
	event.addAdvanced(['tfg:cooling_tower'], (item, advanced, text) => {
		text.add(1, Text.translate('tfg.tooltip.machine.cooling_tower_1'));
		text.add(2, Text.translate('tfg.tooltip.machine.cooling_tower_2'));
		text.add(3, Text.translate('tfg.tooltip.machine.perfect_overclock'));
		text.add(4, Text.translate('tfg.tooltip.machine.subtick'));
		text.add(5, Text.translate('tfg.tooltip.machine.one_energy_hatch'));
	})
	event.addAdvanced(['gtceu:moon_dust_harvester'], (item, advanced, text) => {
		text.add(1, Text.translate('gtceu.tooltip.machine.moon_dust_harvester_1'));
		text.add(2, Text.translate('gtceu.tooltip.machine.moon_dust_harvester_2'));
		text.add(3, Text.translate('tfg.tooltip.machine.coil_energy_discount'));
		text.add(4, Text.translate('tfg.tooltip.machine.two_energy_hatches'));
	})
	event.addAdvanced(['gtceu:ostrum_harvester'], (item, advanced, text) => {
		text.add(1, Text.translate('gtceu.tooltip.machine.ostrum_harvester_1'));
		text.add(2, Text.translate('gtceu.tooltip.machine.ostrum_harvester_2'));
		text.add(3, Text.translate('tfg.tooltip.machine.coil_energy_discount'));
		text.add(4, Text.translate('tfg.tooltip.machine.two_energy_hatches'));
	})
	event.addAdvanced(['tfg:ostrum_linear_accelerator'], (item, advanced, text) => {
		text.add(1, Text.translate('gtceu.tooltip.machine.ostrum_linear_accelerator_1'));
		text.add(2, Text.translate('gtceu.tooltip.machine.ostrum_linear_accelerator_2'));
		text.add(3, Text.translate('gtceu.tooltip.machine.ostrum_linear_accelerator_3'));
		text.add(4, Text.translate('tfg.tooltip.machine.two_energy_hatches'));
	})
	event.addAdvanced(['tfg:heat_exchanger'], (item, advanced, text) => {
		text.add(1, Text.translate('gtceu.tooltip.machine.heat_exchanger_1'));
		text.add(2, Text.translate('gtceu.tooltip.machine.heat_exchanger_2'));
		text.add(3, Text.translate('tfg.tooltip.machine.perfect_overclock'));
		text.add(4, Text.translate('tfg.tooltip.machine.subtick'));
		text.add(5, Text.translate('tfg.tooltip.machine.one_energy_hatch'));
	})
	event.addAdvanced(['gtceu:nuclear_fuel_factory'], (item, advanced, text) => {
		text.add(1, Text.translate('gtceu.tooltip.machine.nuclear_fuel_factory_1'));
		text.add(2, Text.translate('gtceu.tooltip.machine.nuclear_fuel_factory_2'));
		text.add(3, Text.translate('tfg.tooltip.machine.coil_speed_discount'));
		text.add(4, Text.translate('tfg.tooltip.machine.one_energy_hatch'));
	})
	event.addAdvanced(['tfg:steam_bloomery'], (item, advanced, text) => {
		text.add(1, Text.translate('gtceu.tooltip.machine.steam_bloomery_1'));
		text.add(2, Text.translate('gtceu.tooltip.machine.steam_bloomery_2'));
		text.add(3, Text.translate('gtceu.tooltip.machine.steam_bloomery_3'));
		text.add(4, Text.translate('gtceu.tooltip.machine.steam_parallel'));
	})
	event.addAdvanced(['tfg:steam_thermal_centrifuge'], (item, advanced, text) => {
		text.add(1, Text.translate('gtceu.machine.lv_thermal_centrifuge.tooltip'));
		text.add(2, Text.translate('gtceu.tooltip.machine.steam_parallel'));
	})
	event.addAdvanced(['tfg:steam_fuser'], (item, advanced, text) => {
		text.add(1, Text.translate('gtceu.machine.hp_steam_alloy_smelter.tooltip'));
		text.add(2, Text.translate('gtceu.tooltip.machine.steam_parallel'));
	})
	event.addAdvanced(['tfg:steam_squasher'], (item, advanced, text) => {
		text.add(1, Text.translate('gtceu.machine.hp_steam_compressor.tooltip'));
		text.add(2, Text.translate('gtceu.tooltip.machine.steam_parallel'));
	})
	event.addAdvanced(['tfg:steam_presser'], (item, advanced, text) => {
		text.add(1, Text.translate('gtceu.machine.hp_steam_forge_hammer.tooltip'));
		text.add(2, Text.translate('gtceu.tooltip.machine.steam_parallel'));
	})
	event.addAdvanced(['gtceu:large_chemical_reactor'], (item, advanced, text) => {
		text.add(1, Text.translate('tfg.tooltip.machine.perfect_overclock'));
		text.add(2, Text.translate('tfg.tooltip.machine.subtick'));
	})
	event.addAdvanced(['gtceu:coal_liquefaction_tower'], (item, advanced, text) => {
		text.add(1, Text.translate('gtceu.tooltip.machine.coal_liquefaction_tower_1'));
		text.add(2, Text.translate('gtceu.tooltip.machine.coal_liquefaction_tower_2'));
		text.add(3, Text.translate('tfg.tooltip.machine.coil_speed_discount'));
		text.add(4, Text.translate('tfg.tooltip.machine.two_energy_hatches'));
	})
	event.addAdvanced(['tfg:hydroponics_facility'], (item, advanced, text) => {
		text.add(1, Text.translate('tfg.tooltip.machine.hydroponics_facility_1'));
		text.add(2, Text.translate('tfg.tooltip.machine.hydroponics_facility_2'));
		text.add(3, Text.translate('tfg.tooltip.machine.parallel'));
		text.add(4, Text.translate('tfg.tooltip.machine.two_energy_hatches'));
	})
	event.addAdvanced(['tfg:pisciculture_fishery'], (item, advanced, text) => {
		text.add(1, Text.translate('tfg.tooltip.machine.pisciculture_fishery_1'));
		text.add(2, Text.translate('tfg.tooltip.machine.pisciculture_fishery_2'));
		text.add(3, Text.translate('tfg.tooltip.machine.parallel'));
		text.add(4, Text.translate('tfg.tooltip.machine.two_energy_hatches'));
	})
	event.addAdvanced(['tfg:smr_generator'], (item, advanced, text) => {
		text.add(1, Text.translate('tfg.tooltip.machine.smt_1'));
		text.add(2, Text.translate('tfg.tooltip.machine.smt_2'));
		text.add(3, Text.translate('tfg.tooltip.machine.smt_3'));
	})
	event.addAdvanced(['tfg:high_temp_precision_fabricator'], (item, advanced, text) => {
		text.add(1, Text.translate('tfg.tooltip.machine.high_temp_precision_fabricator_1'));
		text.add(2, Text.translate('tfg.tooltip.machine.high_temp_precision_fabricator_2'));
		text.add(3, Text.translate('gtceu.machine.electric_blast_furnace.tooltip.0'));
		text.add(4, Text.translate('gtceu.machine.electric_blast_furnace.tooltip.1'));
		text.add(5, Text.translate('gtceu.machine.electric_blast_furnace.tooltip.2'));
		text.add(6, Text.translate('tfg.tooltip.machine.two_energy_hatches'));
	})
	event.addAdvanced(['deafission:fission_reactor_mk1'], (item, advanced, text) => {
		text.add(1, Text.translate('tfg.tooltip.machine.fission_reactor_mk1_1'));
		text.add(2, Text.translate('tfg.tooltip.machine.fission_reactor_mk1_2'));
	})
	event.addAdvanced(['deafission:fission_reactor_smr1'], (item, advanced, text) => {
		text.add(1, Text.translate('tfg.tooltip.machine.small_fission_reactor_mk1_1'));
		text.add(2, Text.translate('tfg.tooltip.machine.small_fission_reactor_mk1_2'));
	})
	event.addAdvanced(['tfg:nuclear_turbine'], (item, advanced, text) => {
		text.add(1, Text.translate("tfg.tooltip.component.nuclear_turbine_1"));
		text.add(2, Text.translate("tfg.tooltip.component.nuclear_turbine_2"));
	})
	event.addAdvanced(['tfg:heat_battery_mk1'], (item, advanced, text) => {
		text.add(1, Text.translate('tfg.tooltip.machine.heat_battery_1'));
		text.add(2, Text.translate('tfg.tooltip.machine.heat_battery_2'));
		text.add(3, Text.translate('tfg.tooltip.machine.heat_battery_3'));
	})

	event.addAdvanced(['tfg:asphalt_rubble'], (item, advanced, text) => {
		text.add(1, Text.translate('tfg.tooltip.asphalt_rubble.obtain'))
		text.add(2, Text.translate('tfg.tooltip.asphalt_rubble.usage'))
	})

	event.addAdvanced(['tfg:asphalt_road', 'tfg:asphalt_road_slab'], (item, advanced, text) => {
		text.add(1, Text.translate('tfg.tooltip.asphalt_road.marking'))
		text.add(2, Text.translate('tfg.tooltip.asphalt_road.solvent'))
	})
	event.addAdvanced(['tfg:asphalt_road_hot'], (item, advanced, text) => {
		text.add(1, Text.translate('tfg.tooltip.asphalt_road_hot.hazard'))
	})

	let roadMaskIds = [
        "arrow", "corner", "cross", "t", "fill", "double_line",
		"line", "line_slash_l", "line_slash_r", "line_slash_rl",
		"slash_l", "slash_r", "slash_rl",
        "num_0", "num_1", "num_2", "num_3", "num_4",
        "num_5", "num_6", "num_7", "num_8", "num_9",
        "number", "diagonal_line", "fullcorner", "angled_edge_l", "angled_edge_r", "cat", "creeper"
    ];
	roadMaskIds.forEach(mask => {
		event.addAdvanced([`tfg:asphalt_road_stencil_${mask}`], (item, advanced, text) => {
			text.add(1, Text.translate('tfg.tooltip.asphalt_road_stencil.usage'))
		})
	})

	//#endregion

	//#region Planter
	
	event.addAdvanced(['tfg:grow_light'], (item, advanced, text) => {
		text.add(1, Text.translate('tfg.tooltip.grow_light_disapointment'));
	})
	event.addAdvanced(['tfg:rotten_voiding_cover'], (item, advanced, text) => {
		text.add(1, Text.translate('tfg.tooltip.rotten_voiding_cover'));
	})
	event.addAdvanced(['firmalife:climate_station'], (item, advanced, text) => {
		text.add(1, Text.translate('tfg.tooltip.firmalife_greenhouse.oxygen_required.block'));
	})
	event.addAdvanced(['firmalife:large_planter'], (item, advanced, text) => {
		text.add(1, Text.translate('tfg.tooltip.firmalife_greenhouse.oxygen_required.block'));
	})
	event.addAdvanced(['firmalife:quad_planter'], (item, advanced, text) => {
		text.add(1, Text.translate('tfg.tooltip.firmalife_greenhouse.oxygen_required.block'));
	})
	event.addAdvanced(['firmalife:hydroponic_planter'], (item, advanced, text) => {
		text.add(1, Text.translate('tfg.tooltip.firmalife_greenhouse.oxygen_required.block'));
	})
	event.addAdvanced(['firmalife:bonsai_planter'], (item, advanced, text) => {
		text.add(1, Text.translate('tfg.tooltip.firmalife_greenhouse.oxygen_required.block'));
	})
	event.addAdvanced(['firmalife:hanging_planter'], (item, advanced, text) => {
		text.add(1, Text.translate('tfg.tooltip.firmalife_greenhouse.oxygen_required.block'));
	})
	event.addAdvanced(['firmalife:trellis_planter'], (item, advanced, text) => {
		text.add(1, Text.translate('tfg.tooltip.firmalife_greenhouse.oxygen_required.block'));
	})

	//#endregion

	// Hot or not containers
	event.addAdvanced(['#tfg:insulating_container'], (item, advanced, text) => {
		text.add(1, Text.translate("tfg.tooltip.hotornot_container"))
	})
	// Do these in reverse order so the hot one appears on top
	event.addAdvanced(['#tfg:floating_protection_equipment'], (item, advanced, text) => {
		text.add(1, Text.translate("tfg.tooltip.hotornot_floating_equipment"))
	})
	event.addAdvanced(['#tfg:cold_protection_equipment'], (item, advanced, text) => {
		text.add(1, Text.translate("tfg.tooltip.hotornot_cold_equipment"))
	})
	event.addAdvanced(['#tfg:hot_protection_equipment'], (item, advanced, text) => {
		text.add(1, Text.translate("tfg.tooltip.hotornot_hot_equipment"))
	})

	// Insulation
	event.addAdvanced(['gtceu:nano_fiber_helmet', 'gtceu:nano_fiber_chestplate', 'gtceu:nano_fiber_leggings', 'gtceu:nano_fiber_boots'], (item, advanced, text) => {
		text.add(3, Text.translate('tfg.tooltip.armor.nanomuscle_set'));
	})
	event.addAdvanced(['gtceu:quark_matter_helmet', 'gtceu:quark_matter_chestplate', 'gtceu:quark_matter_leggings', 'gtceu:quark_matter_boots'], (item, advanced, text) => {
		text.add(3, Text.translate('tfg.tooltip.armor.quarktech_set'));
	})
	event.addAdvanced([
		'ad_astra:space_helmet', 'ad_astra:space_suit', 'ad_astra:space_pants', 'ad_astra:space_boots',
		'ad_astra:netherite_space_helmet', 'ad_astra:netherite_space_suit', 'ad_astra:netherite_space_pants', 'ad_astra:netherite_space_boots',
		'ad_astra:jet_suit_helmet', 'ad_astra:jet_suit', 'ad_astra:jet_suit_pants', 'ad_astra:jet_suit_boots'
	], (item, advanced, text) => {
		text.add(3, Text.translate('tfg.tooltip.armor.space_suit_set'));
	})
	event.addAdvanced(['sns:blue_steel_toe_hiking_boots'], (item, advanced, text) => {
		text.add(1, Text.translate('tfg.tooltip.armor.blue_steel_toe_hiking_boots_warmth'));
		text.add(2, Text.translate('tfg.tooltip.armor.blue_steel_toe_hiking_boots_insulation'));
	})
	event.addAdvanced(['sns:red_steel_toe_hiking_boots'], (item, advanced, text) => {
		text.add(1, Text.translate('tfg.tooltip.armor.red_steel_toe_hiking_boots_warmth'));
		text.add(2, Text.translate('tfg.tooltip.armor.red_steel_toe_hiking_boots_insulation'));
	})

	// Supports
	global.TFC_WOOD_TYPES.forEach(wood => {
		event.addAdvanced([`tfc:wood/support/${wood}`], (item, advanced, text) => {
			text.add(1, Text.translate('tfg.tooltip.support.tier1'))
		})
	})
	global.AFC_WOOD_TYPES.forEach(wood => {
		event.addAdvanced([`afc:wood/support/${wood}`], (item, advanced, text) => {
			text.add(1, Text.translate('tfg.tooltip.support.tier1'))
		})
	})
	global.BENEATH_WOOD_TYPES.forEach(wood => {
		event.addAdvanced([`beneath:wood/support/${wood}`], (item, advanced, text) => {
			text.add(1, Text.translate('tfg.tooltip.support.tier1'))
		})
	})
	global.AD_ASTRA_WOOD.forEach(wood => {
		event.addAdvanced([`tfg:${wood.name}_support`], (item, advanced, text) => {
			text.add(1, Text.translate('tfg.tooltip.support.tier1'))
		})
	})
	global.WAB_WOOD.forEach(wood => {
		event.addAdvanced([`tfg:wood/support/${wood.name}`], (item, advanced, text) => {
			text.add(1, Text.translate('tfg.tooltip.support.tier1'))
		})
	})
	global.TFG_NEW_WOOD_TYPES.forEach(wood => {
		event.addAdvanced([`tfg:wood/support/${wood.name}`], (item, advanced, text) => {
			text.add(1, Text.translate('tfg.tooltip.support.tier1'))
		})
	})
	event.addAdvanced(['tfg:light_concrete_support', 'tfg:dark_concrete_support', 'tfg:rebar_support'], (item, advanced, text) => {
		text.add(1, Text.translate('tfg.tooltip.support.tier2'))
	})
	event.addAdvanced(['tfg:reinforced_light_concrete_support', 'tfg:reinforced_dark_concrete_support', 'tfg:steel_support'], (item, advanced, text) => {
		text.add(1, Text.translate('tfg.tooltip.support.tier3'))
	})
	for (let [rockId, rock] of Object.entries(global.BIG_ROCK_TABLE)) {
		if (rock.support) {
			if (rockId === "light_concrete" || rockId === "dark_concrete")
				continue;
			event.addAdvanced([rock.support], (item, advanced, text) => {
				text.add(1, Text.translate('tfg.tooltip.support.tier1'))
			})
		}
	}

	// Solar Panel
	event.addAdvanced(['ad_astra:solar_panel'], (item, advanced, text) => {
		text.add(1, Text.translate('tfg.tooltip.solar_panel.single'))
	})

	event.addAdvanced(['gtceu:large_solar_panel'], (item, advanced, text) => {
		text.add(1, Text.translate('tfg.tooltip.solar_panel.large_tier1'))
	})

	event.addAdvanced(['gtceu:large_solar_panel_tier2'], (item, advanced, text) => {
		text.add(1, Text.translate('tfg.tooltip.solar_panel.large_tier2'))
	})

	event.addAdvanced(['gtceu:large_solar_panel_tier3'], (item, advanced, text) => {
		text.add(1, Text.translate('tfg.tooltip.solar_panel.large_tier3'));
		text.add(2, Text.translate('tfg.tooltip.machine.parallel'))
	})

	// Mars Animals
	event.addAdvanced(['species:petrified_egg'], (item, advanced, text) => {
		text.add(1, Text.translate('tfg.tooltip.petrified_egg'))
	})

	event.addAdvanced(['tfg:sniffer_egg'], (item, advanced, text) => {
		text.add(1, Text.translate('tfg.tooltip.attribution.sniffer'));
		text.add(2, Text.translate('tfg.tooltip.large_egg'))
	})

	event.addAdvanced(['tfg:wraptor_egg'], (item, advanced, text) => {
		text.add(1, Text.translate('tfg.tooltip.attribution.wraptor'));
		text.add(2, Text.translate('tfg.tooltip.large_egg'))
	})

	event.addAdvanced(['tfg:sniffer_wool'], (item, advanced, text) => {
		text.add(1, Text.translate('tfg.tooltip.sniffer_wool'))
	})

	event.addAdvanced(['tfg:wraptor_wool'], (item, advanced, text) => {
		text.add(1, Text.translate('tfg.tooltip.wraptor_wool'))
	})

	event.addAdvanced(['tfg:wraptor_sugar'], (item, advanced, text) => {
		text.add(1, Text.translate('tfg.tooltip.wraptor_sugar'))
	})

	// Temperature changing foods
	event.addAdvanced(['#tfg:cooling_foods'], (item, advanced, text) => {
		text.add(1, Text.translate('tfg.tooltip.cooling_foods'))
	})

	event.addAdvanced(['#tfg:warming_foods'], (item, advanced, text) => {
		text.add(1, Text.translate('tfg.tooltip.warming_foods'))
	})

	// Greate tooltips on Create things
	event.addAdvanced(['create:water_wheel'], (item, advanced, text) => {
		text.add(1, Text.translate("greate.tooltip.max_speed").append(Text.translate("tfg.greate.uls_limit")))
	})
	event.addAdvanced([
		'create:large_water_wheel',
		'create:windmill_bearing', 
		'vintageimprovements:belt_grinder',
		'vintageimprovements:spring_coiling_machine',
		'vintageimprovements:vacuum_chamber',
		'vintageimprovements:vibrating_table',
		'vintageimprovements:centrifuge',
		'vintageimprovements:curving_press',
		'vintageimprovements:helve_hammer',
		'createaddition:rolling_mill'
	], (item, advanced, text) => {
		text.add(1, Text.translate("greate.tooltip.max_speed").append(Text.translate("tfg.greate.ls_limit")))
	})
	event.addAdvanced(['steampowered:bronze_steam_engine', 'steampowered:bronze_flywheel'], (item, advanced, text) => {
		text.add(1, Text.translate("greate.tooltip.max_speed").append(Text.translate("tfg.greate.ls_limit")))
		text.add(2, Text.translate("tfg.gui.consumes").append(Text.translate("tooltip.ad_astra.fluid_per_tick", "16")).append(" ").append(Text.translate("material.gtceu.steam")))
	})
	event.addAdvanced(['steampowered:cast_iron_steam_engine', 'steampowered:cast_iron_flywheel'], (item, advanced, text) => {
		text.add(1, Text.translate("greate.tooltip.max_speed").append(Text.translate("tfg.greate.ms_limit")))
		text.add(2, Text.translate("tfg.gui.consumes").append(Text.translate("tooltip.ad_astra.fluid_per_tick", "64")).append(" ").append(Text.translate("material.gtceu.steam")))
	})
	event.addAdvanced(['steampowered:steel_steam_engine', 'steampowered:steel_flywheel'], (item, advanced, text) => {
		text.add(1, Text.translate("greate.tooltip.max_speed").append(Text.translate("tfg.greate.hs_limit")))
		text.add(2, Text.translate("tfg.gui.consumes").append(Text.translate("tooltip.ad_astra.fluid_per_tick", "256")).append(" ").append(Text.translate("material.gtceu.steam")))
	})
	event.addAdvanced(['tfg:titanium_steam_engine', 'tfg:titanium_flywheel'], (item, advanced, text) => {
		text.add(1, Text.translate("greate.tooltip.max_speed").append(Text.translate("tfg.greate.es_limit")))
		text.add(2, Text.translate("tfg.gui.consumes").append(Text.translate("tooltip.ad_astra.fluid_per_tick", "1024")).append(" ").append(Text.translate("material.gtceu.steam")))
	})
	event.addAdvanced(['tfg:generators/steel_combustion_engine'], (item, advanced, text) => {
		text.add(1, Text.translate("greate.tooltip.max_speed").append(Text.translate("tfg.greate.ls_limit")))
		text.add(2, Text.translate("tfg.tooltip.attribution.diesel_generators"))
	})
	event.addAdvanced(['tfg:generators/aluminium_combustion_engine'], (item, advanced, text) => {
		text.add(1, Text.translate("greate.tooltip.max_speed").append(Text.translate("tfg.greate.ms_limit")))
		text.add(2, Text.translate("tfg.tooltip.attribution.diesel_generators"))
	})
	event.addAdvanced(['tfg:generators/stainless_steel_combustion_engine'], (item, advanced, text) => {
		text.add(1, Text.translate("greate.tooltip.max_speed").append(Text.translate("tfg.greate.hs_limit")))
		text.add(2, Text.translate("tfg.tooltip.attribution.diesel_generators"))
	})
	event.addAdvanced(['tfg:generators/titanium_combustion_engine'], (item, advanced, text) => {
		text.add(1, Text.translate("greate.tooltip.max_speed").append(Text.translate("tfg.greate.es_limit")))
		text.add(2, Text.translate("tfg.tooltip.attribution.diesel_generators"))
	})

	// Fluid + item containers
	global.LAB_EQUIPMENT_CONTAINERS.forEach(container => {
		event.addAdvanced([`tfg:${container.type}`], (item, advanced, text) => {
			text.add(1, Text.translate('gtceu.universal.tooltip.fluid_storage_capacity', `${container.capacity}`))
		})
	})
	event.addAdvanced(['#firmalife:big_barrels'], (item, advanced, text) => {
		text.add(1, Text.translate("gtceu.universal.tooltip.item_storage_capacity", "36"))
		text.add(2, Text.translate("gtceu.universal.tooltip.fluid_storage_capacity", "80,000"))
	})
	event.addAdvanced(['fluidlogistics:copper_basket'], (item, advanced, text) => {
		text.add(1, Text.translate("gtceu.universal.tooltip.item_storage_capacity", "27"))
		text.add(2, Text.translate("gtceu.universal.tooltip.fluid_storage_capacity", "8,000"))
	})
	event.addAdvanced(['create:fluid_tank', 'create_connected:fluid_vessel', 'fluidlogistics:multi_fluid_tank', 'fluidlogistics:horizontal_multi_fluid_tank'], (item, advanced, text) => {
		text.add(1, Text.translate("gtceu.universal.tooltip.fluid_storage_capacity", "32,000"))
	})
	event.addAdvanced(['#tfc:barrels'], (item, advanced, text) => {
		text.add(1, Text.translate("gtceu.universal.tooltip.fluid_storage_capacity", "10,000"))
	})
	event.addAdvanced(['tfc:crucible'], (item, advanced, text) => {
		text.add(1, Text.translate("gtceu.universal.tooltip.fluid_storage_capacity", "4,608"))
	})
	event.addAdvanced(['#tfc:fired_vessels'], (item, advanced, text) => {
		text.add(1, Text.translate("gtceu.universal.tooltip.fluid_storage_capacity", "3,024"))
	})
	event.addAdvanced(['tfg:electric_flask', 'tfg:gas_burner'], (item, advanced, text) => {
		text.add(1, Text.translate("gtceu.universal.tooltip.fluid_storage_capacity", "4,000"))
	})
	event.addAdvanced(['waterflasks:iron_flask', 'waterflasks:red_steel_flask'], (item, advanced, text) => {
		text.add(1, Text.translate("gtceu.universal.tooltip.fluid_storage_capacity", "2,000"))
	})
	event.addAdvanced(['tfc:wooden_bucket'], (item, advanced, text) => {
		text.add(1, Text.translate("gtceu.universal.tooltip.fluid_storage_capacity", "1,000"))
	})
	event.addAdvanced(['tfg:mixing_bowl'], (item, advanced, text) => {
		text.add(1, Text.translate("gtceu.universal.tooltip.item_storage_capacity", "3"))
		text.add(2, Text.translate("gtceu.universal.tooltip.fluid_storage_capacity", "8,000"))
	})
	event.addAdvanced(['tfg:copper_pot'], (item, advanced, text) => {
		text.add(1, Text.translate("gtceu.universal.tooltip.item_storage_capacity", "6"))
		text.add(2, Text.translate("gtceu.universal.tooltip.fluid_storage_capacity", "12,000"))
	})
	event.addAdvanced(['#tfg:baking_dishes'], (item, advanced, text) => {
		text.add(1, Text.translate("gtceu.universal.tooltip.item_storage_capacity", "6"))
		text.add(2, Text.translate("gtceu.universal.tooltip.fluid_storage_capacity", "1,000"))
	})
	event.addAdvanced(['waterflasks:leather_flask','tfc:silica_glass_bottle'], (item, advanced, text) => {
		text.add(1, Text.translate("gtceu.universal.tooltip.fluid_storage_capacity", "500"))
	})
	event.addAdvanced(['tfc:hematitic_glass_bottle', 'tfc:volcanic_glass_bottle', 'tfc:olivine_glass_bottle'], (item, advanced, text) => {
		text.add(1, Text.translate("gtceu.universal.tooltip.fluid_storage_capacity", "400"))
	})
	event.addAdvanced(['#tfc:lamps', 'firmalife:hollow_shell'], (item, advanced, text) => {
		text.add(1, Text.translate("gtceu.universal.tooltip.fluid_storage_capacity", "250"))
	})
	event.addAdvanced(['tfc:ceramic/jug'], (item, advanced, text) => {
		text.add(1, Text.translate("gtceu.universal.tooltip.fluid_storage_capacity", "100"))
	})
	event.addAdvanced(['#tfcastikorcarts:supply_cart'], (item, advanced, text) => {
		text.add(1, Text.translate("gtceu.universal.tooltip.item_storage_capacity", "54"))
	})
	event.addAdvanced(['framedblocks:framed_chest'], (item, advanced, text) => {
		text.add(1, Text.translate("gtceu.universal.tooltip.item_storage_capacity", "27"))
	})
	event.addAdvanced(['create:item_vault', 'create_connected:item_silo'], (item, advanced, text) => {
		text.add(1, Text.translate("gtceu.universal.tooltip.item_storage_capacity", "20"))
	})
	event.addAdvanced(['#forge:chests/wooden'], (item, advanced, text) => {
		text.add(1, Text.translate("gtceu.universal.tooltip.item_storage_capacity", "18"))
	})
	event.addAdvanced(['#tfc:fired_large_vessels'], (item, advanced, text) => {
		text.add(1, Text.translate("gtceu.universal.tooltip.item_storage_capacity", "9"))
	})

	//#region Nuclear Fission Tooltips
	event.addAdvanced(['minecraft:blue_ice'], (item, advanced, text) => {
		text.add(1, Text.translate("tfg.tooltip.component.blue_ice"))
	})
	event.addAdvanced(['tfg:glacian_wool_frame'], (item, advanced, text) => {
		text.add(1, Text.translate("tfg.tooltip.component.glacian_fur"))
	})
	event.addAdvanced(['tfg:aes_insulation_frame'], (item, advanced, text) => {
		text.add(1, Text.translate("tfg.tooltip.component.aes_insulation_frame"))
	})
	event.addAdvanced(['tfg:moderate_core_frame'], (item, advanced, text) => {
		text.add(1, Text.translate("tfg.tooltip.component.moderate_core_frame"))
	})
	event.addAdvanced(['tfg:impure_moderate_core_frame'], (item, advanced, text) => {
		text.add(1, Text.translate("tfg.tooltip.component.impure_moderate_core_frame"))
	})
	event.addAdvanced(['tfg:dry_ice'], (item, advanced, text) => {
		text.add(1, Text.translate("tfg.tooltip.component.dry_ice"))
	})
	event.addAdvanced(['tfg:refrigerant_pellet'], (item, advanced, text) => {
		text.add(1, Text.translate("tfg.tooltip.component.refrigerant_pellet"))
	})
	event.addAdvanced(['tfg:terrafirmaguard_pa6'], (item, advanced, text) => {
		text.add(1, Text.translate("tfg.tooltip.component.refrigerant_pellet"))
	})
	event.addAdvanced(['tfg:copper_sandy_frame'], (item, advanced, text) => {
		text.add(1, Text.translate("tfg.tooltip.component.sandy_copper_frame"))
	})
	event.addAdvanced(['tfg:beryllium_sandy_frame'], (item, advanced, text) => {
		text.add(1, Text.translate("tfg.tooltip.component.sandy_beryllium_frame"))
	})
	event.addAdvanced(['tfg:uv_smr_fluid_import_hatch'], (item, advanced, text) => {
		text.add(1, Text.translate("tfg.tooltip.machine.smr_fluid_import_hatch"))
	})

	//#endregion

	event.addAdvanced(['#tfg:rope_ladders'], (item, advanced, text) => {
		text.add(1, Text.translate('tfg.tooltip.rope_ladders'));
	});
	event.addAdvanced(['#tfc:javelins'], (item, advanced, text) => {
		text.add(1, Text.translate('tfg.tooltip.javelin.1'));
		text.add(2, Text.translate('tfg.tooltip.javelin.2'));
	});
	event.addAdvanced(['beneath:unposter'], (item, advanced, text) => {
		text.add(1, Text.translate('tfg.tooltip.unposter'));
	});

	// Wearables
	event.addAdvanced(['tfg:snorkel'], (item, advanced, text) => {
		text.add(1, Text.translate('tfg.tooltip.wearable.snorkel'));
	});
	event.addAdvanced(['tfg:flippers'], (item, advanced, text) => {
		text.add(1, Text.translate('tfg.tooltip.wearable.flippers'));
	});
	event.addAdvanced(['tfg:snowshoes'], (item, advanced, text) => {
		text.add(1, Text.translate('tfg.tooltip.wearable.snowshoes.powder'));
		text.add(2, Text.translate('tfg.tooltip.wearable.snowshoes.snow'));
	});
	event.addAdvanced(['tfg:piglin_disguise'], (item, advanced, text) => {
		text.add(1, Text.translate('tfg.tooltip.piglin_disguise'));
	});
	event.addAdvanced(['minecraft:player_head'], (item, advanced, text) => {
		text.add(1, Text.translate('tfg.tooltip.player_head'));
	});
	event.addAdvanced(['diggerhelmet:mining_speed_modifier'], (item, advanced, text) => {
		text.add(1, Text.translate('tfg.tooltip.digger_helmet_mining_upgrade'));
	});

	// AE2
	event.addAdvanced(['tfg:wireless_card'], (item, advanced, text) => {
		text.add(1, Text.translate('tfg.tooltip.wireless_card_1'));
		text.add(2, Text.translate('tfg.tooltip.wireless_card_2'));
		text.add(3, Text.translate('tfg.tooltip.wireless_card_3'));
		text.add(4, Text.translate('tfg.tooltip.wireless_card_4'));
	})

	event.addAdvanced('ae2:flawless_budding_quartz', (item, advanced, text) => {
      text.add(1, Text.translate('block.ae2.flawless_budding_quartz.tooltip'));
    })
	event.addAdvanced('ae2:flawed_budding_quartz', (item, advanced, text) => {
      text.add(1, Text.translate('block.ae2.flawed_budding_quartz.tooltip'));
    })
	event.addAdvanced('ae2:chipped_budding_quartz', (item, advanced, text) => {
      text.add(1, Text.translate('block.ae2.chipped_budding_quartz.tooltip'));
    })
	event.addAdvanced('ae2:damaged_budding_quartz', (item, advanced, text) => {
      text.add(1, Text.translate('block.ae2.damaged_budding_quartz.tooltip'));
    })

	// Electical Flask

	event.addAdvanced('tfg:electric_flask', (item, advanced, text) => {
      text.add(3, Text.translate('tfg.item.electric_flask.tooltip_1'));
	  text.add(2, Text.translate('tfg.item.electric_flask.tooltip_2'));
    })

	// Deprecated Items
	event.addAdvanced(['vintageimprovements:lathe', 'ae2:fe_p2p_tunnel', 'gtceu:steam_large_turbine', 'gtceu:bronze_large_boiler', 'gtceu:steel_large_boiler', 'gtceu:titanium_large_boiler', 'gtceu:tungstensteel_large_boiler'], (item, advanced, text) => {
		text.add(1, Text.translate('tfg.tooltip.obsolete.depreciated'))
	})

	// Saw can silk harvest ice
	//This kinda sucks, but it works. We're basically getting the default "silk_ice" harvesting tooltip, getting the index, then removing it.
	//Then, we insert on that index our custom tooltip that tells the player it harvests ALL ice blocks
	event.addAdvanced(['#tfg:silk_harvest_ice'], (item, advanced, text) => {
		try {
			const sculptorKey = "item.gtceu.tool.behavior.silk_ice";
			let keyToRemove = text.find(tip => tip.toString().indexOf(sculptorKey) !== -1);
			let indexOf = text.findIndex(tip => tip.toString().indexOf(sculptorKey) !== -1);

			if (indexOf !== -1) {
				text.remove(keyToRemove);
				text.add(indexOf, Text.translate("tfg.tooltip.tool_behaviour.silk_ice"));
			}
		} catch (e) {/** */}
	})

	//#region Generator Exhausts

	const GENERATOR_EXHAUST_TIERS = { lv: '§7LV', mv: '§bMV', hv: '§6HV' };
	const GENERATOR_EXHAUSTS = [
		{ name: 'gas_exhaust', generator: 'block.tfg.large_gas_generator', tiers: ['lv', 'mv', 'hv'] },
		{ name: 'combustion_exhaust', generator: 'block.tfg.large_combustion_generator', tiers: ['lv', 'mv', 'hv'] },
		{ name: 'steam_exhaust', generator: 'block.tfg.large_steam_generator', tiers: ['lv', 'mv'] }
	];
	GENERATOR_EXHAUSTS.forEach(exhaust => {
		exhaust.tiers.forEach(tier => {
			event.addAdvanced([`tfg:casings/${exhaust.name}_${tier}`], (item, advanced, text) => {
				text.add(1, Text.translate('tfg.tooltip.generator_exhaust.generator', Text.translate(exhaust.generator)));
				text.add(2, Text.translate('tfg.tooltip.generator_exhaust.tier', GENERATOR_EXHAUST_TIERS[tier]));
			})
		})
	})

	//#endregion
}
