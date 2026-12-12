function registerTFGMicrobesMaterials(event) {

	const microbe = (id, color, property, iconSet) => {
        event.create(`tfg:${id}`)
            .color(color)
            .iconSet(iconSet ?? GTMaterialIconSet.DULL)
            .property(TFGPropertyKey.MICROBE, property.build())
    }   

	//#region Photolithoautotrophs

	microbe('arthrospira', 0x2E7D5B,
		MicrobeProperty.builder('photolithoautotroph')
			.temperature('mesophile')
			.ph('alkaliphile')
			.oxygen('facultative')
			.cellSize('large')
			.growthForm('filamentous')
			.motility('none'),
        GTMaterialIconSet.getByName('dull'))

	// photosynthesis with H2S
	microbe('chlorobium', 0x6BA33A,
		MicrobeProperty.builder('photolithoautotroph')
			.temperature('mesophile')
			.ph('neutrophile')
			.oxygen('obligate_anaerobe')
			.cellSize('small')
			.growthForm('free_living')
			.motility('none'),
        GTMaterialIconSet.getByName('dull'))

	//#endregion

	//#region Photoorganoheterotrophs

	microbe('heliobacterium', 0x8B6F3A,
		MicrobeProperty.builder('photoorganoheterotroph')
			.temperature('mesophile')
			.ph('neutrophile')
			.oxygen('obligate_anaerobe')
			.cellSize('medium')
			.growthForm('free_living')
			.motility('flagella'),
        GTMaterialIconSet.getByName('dull'))

	//#endregion

	//#region Chemolithoautotrophs

	microbe('sulfolobus', 0xC9B458,
		MicrobeProperty.builder('chemolithoautotroph')
			.temperature('thermophile')
			.ph('acidophile')
			.oxygen('obligate_aerobe')
			.cellSize('small')
			.growthForm('free_living')
			.motility('flagella'),
        GTMaterialIconSet.getByName('dull'))

	microbe('acidithiobacillus_ferrooxidans', 0xB5652E,
		MicrobeProperty.builder('chemolithoautotroph')
			.temperature('mesophile')
			.ph('acidophile')
			.oxygen('facultative')
			.cellSize('small')
			.growthForm('free_living')
			.motility('pili')
			.resistantTo('copper'),
        GTMaterialIconSet.getByName('dull'))

	microbe('gallionella', 0xA0522D,
		MicrobeProperty.builder('chemolithoautotroph')
			.temperature('mesophile')
			.ph('neutrophile')
			.oxygen('microaerophile')
			.cellSize('small')
			.growthForm('biofilm')
			.motility('flagella')
			.resistantTo('arsenic'),
        GTMaterialIconSet.getByName('dull'))

	//#endregion

	//#region Chemoorganoheterotrophs

	microbe('pyrococcus', 0xD9534F,
		MicrobeProperty.builder('chemoorganoheterotroph')
			.temperature('hyperthermophile')
			.ph('neutrophile')
			.oxygen('obligate_anaerobe')
			.cellSize('small')
			.growthForm('free_living')
			.motility('flagella'),
        GTMaterialIconSet.getByName('dull'))

	microbe('psychrobacter', 0xB8D8E8,
		MicrobeProperty.builder('chemoorganoheterotroph')
			.temperature('psychrophile')
			.ph('neutrophile')
			.oxygen('obligate_aerobe')
			.cellSize('medium')
			.growthForm('colonial')
			.motility('none'),
        GTMaterialIconSet.getByName('dull'))

	// produces streptomycin and resist it
	microbe('streptomyces', 0xCFC6A8,
		MicrobeProperty.builder('chemoorganoheterotroph')
			.temperature('mesophile')
			.ph('neutrophile')
			.oxygen('obligate_aerobe')
			.cellSize('large')
			.growthForm('filamentous')
			.motility('none')
			.resistantTo('streptomycin'),
        GTMaterialIconSet.getByName('dull'))

	//#endregion
}