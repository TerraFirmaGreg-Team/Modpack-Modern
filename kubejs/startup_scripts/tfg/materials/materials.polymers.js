// priority: 0
"use strict";

function registerTFGPolymerMaterials(event) {
	event.create('tfg:bakelite')
		.polymer()
		.liquid(new GTFluidBuilder().temperature(430))
		.color(0xF29104)
		.secondaryColor(0xD96005)
		.components('1x phenol', '1x formaldehyde')
		.flags(
			GTMaterialFlags.DISABLE_DECOMPOSITION,
			GTMaterialFlags.NO_SMELTING,
			GTMaterialFlags.GENERATE_PLATE,
			GTMaterialFlags.GENERATE_FOIL
		)

	event.create('tfg:phenolic_resin')
		.liquid(new GTFluidBuilder().temperature(430))
		.flags(GTMaterialFlags.DISABLE_DECOMPOSITION)
		.components('1x phenol', '1x formaldehyde')
		.color(0xFCD7A3)

	event.create('tfg:diethylhexyl_phthalate')
		.liquid(new GTFluidBuilder().temperature(293).attribute(GTFluidAttributes.ACID))
		.formula("C6H4(CO2C8H17)2")
		.color(0xebeace)
		.components('24x carbon', '38x hydrogen', '4x oxygen')
		.hazard(HazardProperty.HazardTrigger.ANY, GTMedicalConditions.IRRITANT)
}