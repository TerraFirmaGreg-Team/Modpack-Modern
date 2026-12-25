"use strict";

function registerTFGVenusMaterials(event) {

	// Ores

	event.create('tfg:calorite')
		.components('8x silicon', '2x strontium', '1x tfg:boron_carbide')
		.color(0xC94D4E)
		.secondaryColor(0x9A296A)
		.iconSet(GTMaterialIconSet.getByName('botryoidal'))
		.ingot()
		.flags(
			GTMaterialFlags.FORCE_GENERATE_BLOCK,
			GTMaterialFlags.GENERATE_PLATE,
			GTMaterialFlags.GENERATE_ROD,
			GTMaterialFlags.GENERATE_FRAME,
			GTMaterialFlags.DISABLE_DECOMPOSITION
		)

	// Air

	event.create('tfg:venus_air')
		.gas(new GTFluidBuilder().state(GTFluidState.GAS).temperature(464))
		.color('0xb8c955')
		.flags(GTMaterialFlags.DISABLE_DECOMPOSITION)
		.components('92x carbon_dioxide', '3x nitrogen', '2x sulfur_dioxide', '1x neon', '1x steam', '1x carbon_monoxide')

	//#region Bromine Line

    event.create('raw_brine')
        .fluid()
        .color(0x947a11)
        //.secondaryColor(0x81FFF9)

    event.create('hot_brine')
        .liquid(320)
        .color(0x944611)

    event.create('hot_chlorinated_brominated_brine')
        .liquid(320)
        .color(0xbf8d5a)
		.components('1x unknown', '1x chlorine')
		.flags(GTMaterialFlags.DISABLE_DECOMPOSITION)

    event.create('brominated_chlorine_vapor')
        .gas(new GTFluidBuilder().state(GTFluidState.GAS).temperature(320))
		.color(0xbf8d5a)
		.components('1x chlorine', '1x bromine', '1x water')
		.flags(GTMaterialFlags.DISABLE_DECOMPOSITION)

    event.create('acidic_bromine_solution')
		.liquid(new GTFluidBuilder().attribute(GTFluidAttributes.ACID))
		.color(0xe7b989)
		.components('1x chlorine', '1x bromine')
		.flags(GTMaterialFlags.DISABLE_DECOMPOSITION)

    event.create('concentrated_bromine_solution')
		.liquid()
		.color(0x905d29)
		.components('1x bromine', '1x chlorine')
		.flags(GTMaterialFlags.DISABLE_DECOMPOSITION)

    event.create('debrominated_brine')
		.liquid()
		.color(0xc3874a)

    event.create('acidic_bromine_exhaust')
        .gas(new GTFluidBuilder().state(GTFluidState.GAS).attribute(GTFluidAttributes.ACID).temperature(293))
		.color(0xec9c4a)
		.components('3x water', '1x chlorine')
		.flags(GTMaterialFlags.DISABLE_DECOMPOSITION)

    event.create('hot_alkaline_debrominated_brine')
		.liquid()
		.color(0xcc6a06)
		.components('2x unknown', '1x chlorine')
		.flags(GTMaterialFlags.DISABLE_DECOMPOSITION)

    event.create('hot_debrominated_brine')
		.liquid(320)
		.color(0xb08e6b)

    event.create('hydrogen_iodide')
        .gas(new GTFluidBuilder().state(GTFluidState.GAS).temperature(293))
		.color(0x82a6ce)
		.components('1x hydrogen', '1x iodine')

	//#endregion

	//#region Geyser

	event.create('tfg:super_heated_vadose_slurry')
        .gas(new GTFluidBuilder().state(GTFluidState.GAS).temperature(1203))
		.color(0xFBED33)
		//.components('1x hydrogen', '1x iodine')
		.iconSet(GTMaterialIconSet.getByName('steam'))

	event.create('tfg:heated_vadose_slurry')
		.liquid(new GTFluidBuilder().state(GTFluidState.LIQUID).temperature(573))
		.color(0xE3D800)
		//.components('1x hydrogen', '1x iodine')
		.iconSet(GTMaterialIconSet.getByName('volatile'))

	event.create('tfg:super_heated_phreatic_brine')
        .gas(new GTFluidBuilder().state(GTFluidState.GAS).temperature(403))
		.color(0xAD20B9)
		//.components('1x hydrogen', '1x iodine')
		.iconSet(GTMaterialIconSet.getByName('steam'))

	event.create('tfg:heated_phreatic_brine')
        .liquid(new GTFluidBuilder().state(GTFluidState.LIQUID).temperature(573))
		.color(0x6B0D73)
		//.components('1x hydrogen', '1x iodine')
		.iconSet(GTMaterialIconSet.getByName('volatile'))

	event.create('tfg:geothermal_silica_brine')
        .liquid(172)
		.color(0xA0C2AF)
		//.components('1x hydrogen', '1x iodine')
		.iconSet(GTMaterialIconSet.getByName('dull'))

	event.create('tfg:vadose_slurry')
        .liquid(320)
		.color(0xC6A927)
		//.components('1x hydrogen', '1x iodine')
		.iconSet(GTMaterialIconSet.getByName('volatile'))

	event.create('tfg:phreatic_brine')
        .liquid(320)
		.color(0x851C8E)
		//.components('1x hydrogen', '1x iodine')
		.iconSet(GTMaterialIconSet.getByName('volatile'))


}