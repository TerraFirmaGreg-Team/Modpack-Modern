// priority: 0
"use strict";

function registerTFGToolMaterialModification(event) {
	const $ROTOR_PROPERTY = Java.loadClass('com.gregtechceu.gtceu.api.data.chemical.material.properties.RotorProperty')
	const $FLUID_PIPE_PROPERTY = Java.loadClass('com.gregtechceu.gtceu.api.data.chemical.material.properties.FluidPipeProperties');

	const {
		GENERATE_BUZZSAW_BLADE,
		GENERATE_SCREWDRIVER_HEAD,
		GENERATE_DRILL_HEAD,
		GENERATE_CHAINSAW_HEAD,
		GENERATE_WRENCH_HEAD,
		GENERATE_WIRE_CUTTER_HEAD,
		GENERATE_REPAIR_KIT,
		GENERATE_SCYTHE_HEAD
	} = TFGMaterialFlags;

	const $GTToolType = Java.loadClass('com.gregtechceu.gtceu.api.item.tool.GTToolType')
	const $toolTypes = $GTToolType.getTypes()

	const ULVTools = [
		GTToolType.AXE,
		GTToolType.PICKAXE,
		GTToolType.HARD_HAMMER,
		GTToolType.BUTCHERY_KNIFE,
		GTToolType.SWORD,
		GTToolType.FILE,
		GTToolType.SAW,
		GTToolType.SHOVEL,
		GTToolType.SHOVEL,
		GTToolType.SPADE,
		GTToolType.MINING_HAMMER,
		GTToolType.HOE,
		GTToolType.KNIFE,
		GTToolType.SCYTHE,
		GTToolType.WIRE_CUTTER,
		GTToolType.SCREWDRIVER,
		GTToolType.WRENCH,
		GTToolType.CROWBAR
	]

	const LVTools = [
		GTToolType.AXE,
		GTToolType.PICKAXE,
		GTToolType.HARD_HAMMER,
		GTToolType.BUTCHERY_KNIFE,
		GTToolType.SWORD,
		GTToolType.FILE,
		GTToolType.SAW,
		GTToolType.SHOVEL,
		GTToolType.SPADE,
		GTToolType.MINING_HAMMER,
		GTToolType.HOE,
		GTToolType.KNIFE,
		GTToolType.BUZZSAW,
		GTToolType.SCYTHE,
		$toolTypes.get("lv_scythe"),
		GTToolType.WIRE_CUTTER,
		GTToolType.WIRE_CUTTER_LV,
		GTToolType.DRILL_LV,
		GTToolType.SCREWDRIVER,
		GTToolType.SCREWDRIVER_LV,
		GTToolType.CHAINSAW_LV,
		GTToolType.WRENCH,
		GTToolType.WRENCH_LV,
		GTToolType.CROWBAR
	]

	const MVTools = [
		GTToolType.HARD_HAMMER,
		GTToolType.BUTCHERY_KNIFE,
		GTToolType.SWORD,
		GTToolType.FILE,
		GTToolType.HOE,
		GTToolType.KNIFE,
		$toolTypes.get("mv_buzzsaw"),
		$toolTypes.get("mv_scythe"),
		$toolTypes.get("mv_wirecutter"),
		GTToolType.DRILL_MV,
		$toolTypes.get("mv_screwdriver"),
		$toolTypes.get("mv_chainsaw"),
		$toolTypes.get("mv_wrench"),
		GTToolType.CROWBAR
	]

	const HVTools = [
		GTToolType.HARD_HAMMER,
		GTToolType.BUTCHERY_KNIFE,
		GTToolType.SWORD,
		GTToolType.FILE,
		GTToolType.HOE,
		GTToolType.KNIFE,
		$toolTypes.get("hv_buzzsaw"),
		$toolTypes.get("hv_scythe"),
		GTToolType.WIRE_CUTTER_HV,
		GTToolType.DRILL_HV,
		GTToolType.SCREWDRIVER_HV,
		GTToolType.CHAINSAW_HV,
		GTToolType.WRENCH_HV,
		GTToolType.CROWBAR
	]

	const EVTools = [
		GTToolType.HARD_HAMMER,
		GTToolType.BUTCHERY_KNIFE,
		GTToolType.SWORD,
		GTToolType.FILE,
		GTToolType.HOE,
		GTToolType.KNIFE,
		$toolTypes.get("ev_buzzsaw"),
		$toolTypes.get("ev_scythe"),
		$toolTypes.get("ev_wirecutter"),
		GTToolType.DRILL_EV,
		$toolTypes.get("ev_screwdriver"),
		$toolTypes.get("ev_chainsaw"),
		$toolTypes.get("ev_wrench"),
		GTToolType.CROWBAR
	]

	const IVTools = [
		GTToolType.HARD_HAMMER,
		GTToolType.BUTCHERY_KNIFE,
		GTToolType.SWORD,
		GTToolType.FILE,
		GTToolType.HOE,
		GTToolType.KNIFE,
		$toolTypes.get("iv_buzzsaw"),
		$toolTypes.get("iv_scythe"),
		GTToolType.WIRE_CUTTER_IV,
		GTToolType.DRILL_IV,
		GTToolType.SCREWDRIVER_IV,
		GTToolType.CHAINSAW_IV,
		GTToolType.WRENCH_IV,
		GTToolType.CROWBAR
	]

	const LUVTools = [
		GTToolType.HARD_HAMMER,
		GTToolType.BUTCHERY_KNIFE,
		GTToolType.SWORD,
		GTToolType.FILE,
		GTToolType.HOE,
		GTToolType.KNIFE,
		$toolTypes.get("luv_buzzsaw"),
		$toolTypes.get("luv_scythe"),
		$toolTypes.get("luv_wirecutter"),
		$toolTypes.get("luv_drill"),
		$toolTypes.get("luv_screwdriver"),
		$toolTypes.get("luv_chainsaw"),
		$toolTypes.get("luv_wrench"),
		GTToolType.CROWBAR
	]

	const ZPMTools = [
		GTToolType.HARD_HAMMER,
		GTToolType.BUTCHERY_KNIFE,
		GTToolType.SWORD,
		GTToolType.FILE,
		GTToolType.HOE,
		GTToolType.KNIFE,
		$toolTypes.get("zpm_buzzsaw"),
		$toolTypes.get("zpm_scythe"),
		$toolTypes.get("zpm_wirecutter"),
		$toolTypes.get("zpm_drill"),
		$toolTypes.get("zpm_screwdriver"),
		$toolTypes.get("zpm_chainsaw"),
		$toolTypes.get("zpm_wrench"),
		GTToolType.CROWBAR,
		//Hidden
		GTToolType.SCYTHE,
		GTToolType.PICKAXE,
		GTToolType.WRENCH,
		GTToolType.SCREWDRIVER,
		GTToolType.WIRE_CUTTER,
		GTToolType.HARD_HAMMER
	]

	//#region Tools

	const toRemove = [
		// Remove all the tools we don't want anymore
		GTMaterials.CobaltBrass,
		GTMaterials.Diamond,
		GTMaterials.Invar,
		GTMaterials.RoseGold,
		GTMaterials.SterlingSilver,
		GTMaterials.Aluminium,
		//GTMaterials.Polyethylene,
		//GTMaterials.Polybenzimidazole,
		//GTMaterials.Polytetrafluoroethylene,
		GTMaterials.Titanium,
		GTMaterials.TungstenSteel,
		GTMaterials.Netherite,
		GTMaterials.StainlessSteel,
		GTMaterials.Darmstadtium,
		GTMaterials.RhodiumPlatedPalladium,
		// Remove all the tools we want to rebalance
		GTMaterials.DamascusSteel,
		GTMaterials.Bronze,
		GTMaterials.WroughtIron,
		GTMaterials.Steel,
		GTMaterials.BlueSteel,
		GTMaterials.RedSteel,
		GTMaterials.VanadiumSteel,
		GTMaterials.Ultimet,
		GTMaterials.TungstenCarbide,
		GTMaterials.HSSE,
		GTMaterials.Duranium,
		GTMaterials.NaquadahAlloy,
		GTMaterials.Neutronium
	];

	for (let mat of toRemove) {
		if (mat.hasProperty(PropertyKey.TOOL)) {
			mat.removeProperty(PropertyKey.TOOL);
		}
	}

	// Cast iron tools don't make sense but gregtech shits itself if they're missing,
	// so I'm just giving them terrible terrible stats
	GTMaterials.Iron.removeProperty(PropertyKey.TOOL);
	GTMaterials.Iron.setProperty(PropertyKey.TOOL, ToolProperty.Builder.of(2.5, 1.0, 20, 2, [GTToolType.PICKAXE]).build());

	// Balance Tools

	const DURABILITY_MULTIPLIER = 5;

	GTMaterials.Stone.setProperty(PropertyKey.TOOL, ToolProperty.Builder.of(1.2, 0.1, 48, 1, [
		GTToolType.AXE,
		GTToolType.HARD_HAMMER,
		GTToolType.HOE,
		GTToolType.KNIFE,
		GTToolType.SHOVEL
	]).build());
	
	GTMaterials.Flint.removeProperty(PropertyKey.TOOL);
	GTMaterials.Flint.setProperty(PropertyKey.TOOL, ToolProperty.Builder.of(1.5, 0.25, 24 * DURABILITY_MULTIPLIER, 1, [
		GTToolType.AXE,
		GTToolType.HOE,
		GTToolType.KNIFE,
		GTToolType.SHOVEL,
		GTToolType.SWORD
	]).build());

	TFGHelpers.getMaterial('arsenic_bronze').setProperty(PropertyKey.TOOL, ToolProperty.Builder.of(3.1, 2.25, 212 * DURABILITY_MULTIPLIER, 2, [
		GTToolType.HOE,
		GTToolType.KNIFE,
		GTToolType.SHOVEL,
		GTToolType.BUTCHERY_KNIFE,
		GTToolType.SPADE,
		GTToolType.SCYTHE,
		GTToolType.MINING_HAMMER,
		GTToolType.SWORD,
		GTToolType.AXE
	]).build());

	// ULV

	// Harvest speed, attack damage, durability, harvest level, tool types
	// For attack damage, add 5 to the number to get GT's tooltip value, or add 4 to get TFC's tooltip value
	// (i.e., copper's damage is 0.25, but in-game TFC says it's 4.25 while GT says it's 5.25)
	GTMaterials.Copper.addFlags(GENERATE_SCREWDRIVER_HEAD, GENERATE_WRENCH_HEAD, GENERATE_WIRE_CUTTER_HEAD, GENERATE_REPAIR_KIT, GENERATE_SCYTHE_HEAD);
	GTMaterials.Copper.setProperty(PropertyKey.TOOL, ToolProperty.Builder.of(2.0, 0.25, 132 * DURABILITY_MULTIPLIER, 2, ULVTools).build());

	GTMaterials.BismuthBronze.addFlags(GENERATE_SCREWDRIVER_HEAD, GENERATE_WRENCH_HEAD, GENERATE_WIRE_CUTTER_HEAD, GENERATE_REPAIR_KIT, GENERATE_SCYTHE_HEAD);
	GTMaterials.BismuthBronze.setProperty(PropertyKey.TOOL, ToolProperty.Builder.of(2.7, 2, 195 * DURABILITY_MULTIPLIER, 2, ULVTools.concat(GTToolType.MORTAR)).build());

	GTMaterials.BlackBronze.addFlags(GENERATE_SCREWDRIVER_HEAD, GENERATE_WRENCH_HEAD, GENERATE_WIRE_CUTTER_HEAD, GENERATE_REPAIR_KIT, GENERATE_SCYTHE_HEAD);
	GTMaterials.BlackBronze.setProperty(PropertyKey.TOOL, ToolProperty.Builder.of(3.1, 2.25, 188 * DURABILITY_MULTIPLIER, 2, ULVTools.concat(GTToolType.MORTAR)).build());

	GTMaterials.Bronze.addFlags(GENERATE_SCREWDRIVER_HEAD, GENERATE_WRENCH_HEAD, GENERATE_WIRE_CUTTER_HEAD, GENERATE_REPAIR_KIT, GENERATE_SCYTHE_HEAD);
	GTMaterials.Bronze.setProperty(PropertyKey.TOOL, ToolProperty.Builder.of(3, 2.5, 212 * DURABILITY_MULTIPLIER, 2, ULVTools.concat(GTToolType.MORTAR)).build());

	GTMaterials.WroughtIron.addFlags(GENERATE_SCREWDRIVER_HEAD, GENERATE_WRENCH_HEAD, GENERATE_WIRE_CUTTER_HEAD, GENERATE_REPAIR_KIT, GENERATE_SCYTHE_HEAD);
	GTMaterials.WroughtIron.setProperty(PropertyKey.TOOL, ToolProperty.Builder.of(4, 2.75, 384 * DURABILITY_MULTIPLIER, 2, ULVTools.concat(GTToolType.MORTAR)).build());

	GTMaterials.Steel.addFlags(GENERATE_SCREWDRIVER_HEAD, GENERATE_WRENCH_HEAD, GENERATE_WIRE_CUTTER_HEAD, GENERATE_REPAIR_KIT, GENERATE_SCYTHE_HEAD);
	GTMaterials.Steel.setProperty(PropertyKey.TOOL, ToolProperty.Builder.of(5, 3.75, 512 * DURABILITY_MULTIPLIER, 3, ULVTools.concat(GTToolType.MORTAR)).build());

	GTMaterials.DamascusSteel.setProperty(PropertyKey.TOOL, ToolProperty.Builder.of(6, 4.0, 1024 * DURABILITY_MULTIPLIER, 3, ULVTools.concat(GTToolType.MORTAR)).build());

	GTMaterials.BlackSteel.addFlags(GENERATE_SCREWDRIVER_HEAD, GENERATE_WRENCH_HEAD, GENERATE_WIRE_CUTTER_HEAD, GENERATE_REPAIR_KIT, GENERATE_SCYTHE_HEAD);
	GTMaterials.BlackSteel.setProperty(PropertyKey.TOOL, ToolProperty.Builder.of(6, 6, 612 * DURABILITY_MULTIPLIER, 3, ULVTools.concat(GTToolType.MORTAR)).build());

	// LV

	GTMaterials.BlueSteel.addFlags(GENERATE_SCREWDRIVER_HEAD, GENERATE_WRENCH_HEAD, GENERATE_WIRE_CUTTER_HEAD, GENERATE_BUZZSAW_BLADE, GENERATE_DRILL_HEAD, GENERATE_CHAINSAW_HEAD, GENERATE_REPAIR_KIT, GENERATE_SCYTHE_HEAD);
	GTMaterials.BlueSteel.setProperty(PropertyKey.TOOL, ToolProperty.Builder.of(9, 7, 804 * DURABILITY_MULTIPLIER, 3, LVTools).build());

	GTMaterials.RedSteel.addFlags(GENERATE_SCREWDRIVER_HEAD, GENERATE_WRENCH_HEAD, GENERATE_WIRE_CUTTER_HEAD, GENERATE_BUZZSAW_BLADE, GENERATE_DRILL_HEAD, GENERATE_CHAINSAW_HEAD, GENERATE_REPAIR_KIT, GENERATE_SCYTHE_HEAD);
	GTMaterials.RedSteel.setProperty(PropertyKey.TOOL, ToolProperty.Builder.of(6, 9, 1560 * DURABILITY_MULTIPLIER, 3, LVTools).build());

	// MV

	// Diamond Tipped Tools - 11 - 6 - 1024 - 3

	GTMaterials.VanadiumSteel.addFlags(GENERATE_SCREWDRIVER_HEAD, GENERATE_WRENCH_HEAD, GENERATE_WIRE_CUTTER_HEAD, GENERATE_BUZZSAW_BLADE, GENERATE_DRILL_HEAD, GENERATE_CHAINSAW_HEAD, GENERATE_REPAIR_KIT, GENERATE_SCYTHE_HEAD);
	GTMaterials.VanadiumSteel.setProperty(PropertyKey.TOOL, ToolProperty.Builder.of(5, 11, 2048 * DURABILITY_MULTIPLIER, 3, MVTools).build());

	TFGHelpers.getMaterial('diamond_tipped_mo_50_re').addFlags(GENERATE_SCREWDRIVER_HEAD, GENERATE_WRENCH_HEAD, GENERATE_WIRE_CUTTER_HEAD, GENERATE_BUZZSAW_BLADE, GENERATE_DRILL_HEAD, GENERATE_CHAINSAW_HEAD, GENERATE_REPAIR_KIT, GENERATE_SCYTHE_HEAD)
	TFGHelpers.getMaterial('diamond_tipped_mo_50_re').setProperty(PropertyKey.TOOL, ToolProperty.Builder.of(11, 9, 1024 * DURABILITY_MULTIPLIER, 3, MVTools).build());

	// HV

	GTMaterials.Ultimet.addFlags(GENERATE_SCREWDRIVER_HEAD, GENERATE_WRENCH_HEAD, GENERATE_WIRE_CUTTER_HEAD, GENERATE_BUZZSAW_BLADE, GENERATE_DRILL_HEAD, GENERATE_CHAINSAW_HEAD, GENERATE_REPAIR_KIT, GENERATE_SCYTHE_HEAD);
	GTMaterials.Ultimet.setProperty(PropertyKey.TOOL, ToolProperty.Builder.of(16, 12, 1678 * DURABILITY_MULTIPLIER, 4, HVTools).build());

	TFGHelpers.getMaterial('boron_carbide').addFlags(GENERATE_SCREWDRIVER_HEAD, GENERATE_WRENCH_HEAD, GENERATE_WIRE_CUTTER_HEAD, GENERATE_BUZZSAW_BLADE, GENERATE_DRILL_HEAD, GENERATE_CHAINSAW_HEAD, GENERATE_REPAIR_KIT, GENERATE_SCYTHE_HEAD);
	TFGHelpers.getMaterial('boron_carbide').setProperty(PropertyKey.TOOL, ToolProperty.Builder.of(10, 14, 3678 * DURABILITY_MULTIPLIER, 3, HVTools).build());

	// EV

	GTMaterials.TungstenCarbide.addFlags(GENERATE_SCREWDRIVER_HEAD, GENERATE_WRENCH_HEAD, GENERATE_WIRE_CUTTER_HEAD, GENERATE_BUZZSAW_BLADE, GENERATE_DRILL_HEAD, GENERATE_CHAINSAW_HEAD, GENERATE_REPAIR_KIT, GENERATE_SCYTHE_HEAD);
	GTMaterials.TungstenCarbide.setProperty(PropertyKey.TOOL, ToolProperty.Builder.of(34, 15, 1024 * DURABILITY_MULTIPLIER, 4, EVTools).build());

	TFGHelpers.getMaterial('ostrum_iodide').addFlags(GENERATE_SCREWDRIVER_HEAD, GENERATE_WRENCH_HEAD, GENERATE_WIRE_CUTTER_HEAD, GENERATE_BUZZSAW_BLADE, GENERATE_DRILL_HEAD, GENERATE_CHAINSAW_HEAD, GENERATE_REPAIR_KIT, GENERATE_SCYTHE_HEAD);
	TFGHelpers.getMaterial('ostrum_iodide').setProperty(PropertyKey.TOOL, ToolProperty.Builder.of(20, 18, 3096 * DURABILITY_MULTIPLIER, 4, EVTools).build());

	// IV

	GTMaterials.HSSE.addFlags(GENERATE_SCREWDRIVER_HEAD, GENERATE_WRENCH_HEAD, GENERATE_WIRE_CUTTER_HEAD, GENERATE_BUZZSAW_BLADE, GENERATE_DRILL_HEAD, GENERATE_CHAINSAW_HEAD, GENERATE_REPAIR_KIT, GENERATE_SCYTHE_HEAD);
	GTMaterials.HSSE.setProperty(PropertyKey.TOOL, ToolProperty.Builder.of(44, 23, 4012 * DURABILITY_MULTIPLIER, 3, IVTools).build());

	// LuV

	GTMaterials.Duranium.addFlags(GENERATE_SCREWDRIVER_HEAD, GENERATE_WRENCH_HEAD, GENERATE_WIRE_CUTTER_HEAD, GENERATE_BUZZSAW_BLADE, GENERATE_DRILL_HEAD, GENERATE_CHAINSAW_HEAD, GENERATE_REPAIR_KIT, GENERATE_SCYTHE_HEAD);
	GTMaterials.Duranium.setProperty(PropertyKey.TOOL, ToolProperty.Builder.of(54, 29, 8192 * DURABILITY_MULTIPLIER, 5, LUVTools).build());

	GTMaterials.NaquadahAlloy.addFlags(GENERATE_SCREWDRIVER_HEAD, GENERATE_WRENCH_HEAD, GENERATE_WIRE_CUTTER_HEAD, GENERATE_BUZZSAW_BLADE, GENERATE_DRILL_HEAD, GENERATE_CHAINSAW_HEAD, GENERATE_REPAIR_KIT, GENERATE_SCYTHE_HEAD);
	GTMaterials.NaquadahAlloy.setProperty(PropertyKey.TOOL, ToolProperty.Builder.of(64, 24, 8192 * DURABILITY_MULTIPLIER, 5, LUVTools).build());

	// UV

	GTMaterials.Neutronium.addFlags(GENERATE_SCREWDRIVER_HEAD, GENERATE_WRENCH_HEAD, GENERATE_WIRE_CUTTER_HEAD, GENERATE_BUZZSAW_BLADE, GENERATE_DRILL_HEAD, GENERATE_CHAINSAW_HEAD, GENERATE_SCYTHE_HEAD);
	GTMaterials.Neutronium.setProperty(PropertyKey.TOOL, ToolProperty.Builder.of(180.0, 100.0, 65535, 6, ZPMTools).unbreakable().build());

	//#endregion

	//#region Turbine

	// Remove all the Turbine Rotors we don't want anymore
	const noRotorMaterials = [
		GTMaterials.Bronze,
		GTMaterials.SterlingSilver,
		GTMaterials.BlackBronze,
		GTMaterials.CobaltBrass,
		GTMaterials.Manganese,
		GTMaterials.Molybdenum,
		GTMaterials.RoseGold,
		GTMaterials.Iron,
		GTMaterials.BismuthBronze,
		GTMaterials.Brass,
		GTMaterials.Chromium,
		GTMaterials.Invar,
		GTMaterials.Steel,
		GTMaterials.Magnalium,
		GTMaterials.WroughtIron,
		GTMaterials.Aluminium,
		GTMaterials.Neodymium,
		GTMaterials.VanadiumSteel,
		GTMaterials.StainlessSteel,
		GTMaterials.Titanium,
		GTMaterials.Tungsten,
		GTMaterials.TungstenSteel,
		GTMaterials.TungstenCarbide,
		GTMaterials.HSSG,
		GTMaterials.HSSE,
		GTMaterials.Iridium,
		GTMaterials.RhodiumPlatedPalladium,
		GTMaterials.Naquadah,
		GTMaterials.Osmium,
	];
	for (let mat of noRotorMaterials) {
		if (mat.hasProperty(PropertyKey.ROTOR)) {
			mat.removeProperty(PropertyKey.ROTOR);
		}
	};

	// Balance Turbine Rotors Stats

	const BalanceRotorMaterials = [
		GTMaterials.Ultimet,
		GTMaterials.HSSS,
		GTMaterials.Osmiridium,
		GTMaterials.NaquadahAlloy,
		GTMaterials.Tritanium
	];
	for (let mat of BalanceRotorMaterials) {
		if (mat.hasProperty(PropertyKey.ROTOR)) {
			mat.removeProperty(PropertyKey.ROTOR);
		}
	};

	GTMaterials.Ultimet.setProperty(PropertyKey.ROTOR, new $ROTOR_PROPERTY(140, 140, 4, 786));
	GTMaterials.HSSS.setProperty(PropertyKey.ROTOR, new $ROTOR_PROPERTY(280, 200, 7, 1986));
	GTMaterials.Osmiridium.setProperty(PropertyKey.ROTOR, new $ROTOR_PROPERTY(320, 200, 12, 2364));
	GTMaterials.NaquadahAlloy.setProperty(PropertyKey.ROTOR, new $ROTOR_PROPERTY(370, 180, 13, 3840));
	GTMaterials.Tritanium.setProperty(PropertyKey.ROTOR, new $ROTOR_PROPERTY(380, 240, 15, 7680));

	// New Materials - Require MaterialFlags (Plates, Bolt/Screwdriver)

	GTMaterials.get('vanadium').setProperty(PropertyKey.ROTOR, new $ROTOR_PROPERTY(90, 80, 2, 412));
	TFGHelpers.getMaterial('rene_41').setProperty(PropertyKey.ROTOR, new $ROTOR_PROPERTY(120, 110, 2, 892));
	TFGHelpers.getMaterial('silicon_carbide_silicon_carbide').setProperty(PropertyKey.ROTOR, new $ROTOR_PROPERTY(200, 50, 2, 238));
	GTMaterials.get('rocket_alloy_t1').setProperty(PropertyKey.ROTOR, new $ROTOR_PROPERTY(170, 105, 3, 1215));
	TFGHelpers.getMaterial('inconel_718').setProperty(PropertyKey.ROTOR, new $ROTOR_PROPERTY(230, 180, 4, 1536));
	TFGHelpers.getMaterial('tungsten_bismuth_oxide_composite').setProperty(PropertyKey.ROTOR, new $ROTOR_PROPERTY(270, 80, 7, 465));
	GTMaterials.get('rocket_alloy_t2').setProperty(PropertyKey.ROTOR, new $ROTOR_PROPERTY(210, 150, 5, 2484));
	TFGHelpers.getMaterial('mo_si_b').setProperty(PropertyKey.ROTOR, new $ROTOR_PROPERTY(290, 210, 6, 2114));
	//GTMaterials.getMaterial('rocket_alloy_t3').setProperty(PropertyKey.ROTOR, new $ROTOR_PROPERTY(300, 160, 8, 3840));
	//TFGHelpers.getMaterial('ysz').setProperty(PropertyKey.ROTOR, new $ROTOR_PROPERTY(270, 220, 10, 5310));

	//#endregion

	//#region Fluid Pipes

	// Old Pipe we keep so we don't break worlds
	GTMaterials.RedSteel.setProperty(PropertyKey.FLUID_PIPE, new $FLUID_PIPE_PROPERTY(370, 75, true, false, true, false));
	GTMaterials.BlueSteel.setProperty(PropertyKey.FLUID_PIPE, new $FLUID_PIPE_PROPERTY(4618, 75, true, false, false, false));
	GTMaterials.get('ostrum').setProperty(PropertyKey.FLUID_PIPE, new $FLUID_PIPE_PROPERTY(3700, 150, true, false, true, false));
	GTMaterials.BlackBronze.setProperty(PropertyKey.FLUID_PIPE, new $FLUID_PIPE_PROPERTY(1696, 20, true, false, false, false));
	GTMaterials.BismuthBronze.setProperty(PropertyKey.FLUID_PIPE, new $FLUID_PIPE_PROPERTY(1696, 20, true, false, false, false));
	TFGHelpers.getMaterial('tungsten_bismuth_oxide_composite').setProperty(PropertyKey.FLUID_PIPE, new $FLUID_PIPE_PROPERTY(4250, 1700, true, false, false, false));

	// Balance Fluid Pipe Stats

	const BalanceFluidPipeMaterials = [
		GTMaterials.Wood,
		GTMaterials.Copper,
		GTMaterials.Bronze,
		GTMaterials.TinAlloy,
		GTMaterials.Gold,
		GTMaterials.Potin,
		GTMaterials.Steel,
		GTMaterials.Polyethylene,
		GTMaterials.StainlessSteel,
		GTMaterials.Aluminium,
		GTMaterials.Polytetrafluoroethylene,
		GTMaterials.Titanium,
		GTMaterials.TungstenSteel,
		GTMaterials.Polybenzimidazole,
		GTMaterials.NiobiumTitanium,
		GTMaterials.Naquadah,
		GTMaterials.Iridium,
		GTMaterials.Duranium
	];
	for (let mat of BalanceFluidPipeMaterials) {
		if (mat.hasProperty(PropertyKey.FLUID_PIPE)) {
			mat.removeProperty(PropertyKey.FLUID_PIPE);
		}
	};

		GTMaterials.Wood.setProperty(PropertyKey.FLUID_PIPE, 					new $FLUID_PIPE_PROPERTY(340, 	10, 	false, false, false, false));
		GTMaterials.Copper.setProperty(PropertyKey.FLUID_PIPE, 					new $FLUID_PIPE_PROPERTY(1696, 	12, 	true, false, false, false));
		GTMaterials.Bronze.setProperty(PropertyKey.FLUID_PIPE, 					new $FLUID_PIPE_PROPERTY(1696, 	40, 	true, false, false, false));
		GTMaterials.TinAlloy.setProperty(PropertyKey.FLUID_PIPE,				new $FLUID_PIPE_PROPERTY(1572, 	40, 	true, false, false, false));
		GTMaterials.Gold.setProperty(PropertyKey.FLUID_PIPE, 					new $FLUID_PIPE_PROPERTY(1671, 	50, 	true, true, false, false));
		GTMaterials.Potin.setProperty(PropertyKey.FLUID_PIPE, 					new $FLUID_PIPE_PROPERTY(1546, 	80, 	true, false, false, false));
		GTMaterials.Steel.setProperty(PropertyKey.FLUID_PIPE, 					new $FLUID_PIPE_PROPERTY(1855, 	100,	true, false, false, false));
		GTMaterials.Polyethylene.setProperty(PropertyKey.FLUID_PIPE, 			new $FLUID_PIPE_PROPERTY(370, 	120, 	true, false, false, false));
		GTMaterials.StainlessSteel.setProperty(PropertyKey.FLUID_PIPE, 			new $FLUID_PIPE_PROPERTY(2428, 	150,	true, true, true, false));
		GTMaterials.Aluminium.setProperty(PropertyKey.FLUID_PIPE, 				new $FLUID_PIPE_PROPERTY(1166, 	200,	true, false, false, false));
		GTMaterials.Polytetrafluoroethylene.setProperty(PropertyKey.FLUID_PIPE, new $FLUID_PIPE_PROPERTY(600, 	800, 	true, true, false, false));
		GTMaterials.Titanium.setProperty(PropertyKey.FLUID_PIPE, 				new $FLUID_PIPE_PROPERTY(3426, 	1200,	true, false, true, false));
		GTMaterials.TungstenSteel.setProperty(PropertyKey.FLUID_PIPE, 			new $FLUID_PIPE_PROPERTY(5137, 	1800,	true, false, true, false));
		GTMaterials.Polybenzimidazole.setProperty(PropertyKey.FLUID_PIPE, 		new $FLUID_PIPE_PROPERTY(1000, 	2800,	true, false, false, false));
		GTMaterials.NiobiumTitanium.setProperty(PropertyKey.FLUID_PIPE, 		new $FLUID_PIPE_PROPERTY(7300, 	1400,	true, true, false, false));
		GTMaterials.Naquadah.setProperty(PropertyKey.FLUID_PIPE, 				new $FLUID_PIPE_PROPERTY(3776, 	1600,	true, false, true, true));
		GTMaterials.Iridium.setProperty(PropertyKey.FLUID_PIPE, 				new $FLUID_PIPE_PROPERTY(3398, 	2000,	true, false, true, false));
		GTMaterials.Duranium.setProperty(PropertyKey.FLUID_PIPE, 				new $FLUID_PIPE_PROPERTY(9625, 	4000,	true, true, true, true));

}