function registerTFGMicrobesMaterials(event) {

	const microbe = (id, color, property, iconSet) => {
        event.create(`tfg:${id}`)
            .color(color)
            .iconSet(iconSet ?? GTMaterialIconSet.DULL)
            .property(TFGPropertyKey.MICROBE, property.build())
    }   

	//#region Photolithoautotrophs

	microbe('arthrospira', 0x5BECAE,
		MicrobeProperty.builder('photolithoautotroph')
			.temperature('mesophile')
			.ph('alkaliphile')
			.oxygen('facultative')
			.cellSize('large')
			.growthForm('filamentous')
			.motility('none'),
        GTMaterialIconSet.getByName('microbe_static'))

	// photosynthesis with H2S
	microbe('chlorobium', 0x97EC4C,
		MicrobeProperty.builder('photolithoautotroph')
			.temperature('mesophile')
			.ph('neutrophile')
			.oxygen('obligate_anaerobe')
			.cellSize('small')
			.growthForm('free_living')
			.motility('none'),
        GTMaterialIconSet.getByName('microbe_static'))

	//#endregion

	//#region Photoorganoheterotrophs

	microbe('heliobacterium', 0xE0B057,
		MicrobeProperty.builder('photoorganoheterotroph')
			.temperature('mesophile')
			.ph('neutrophile')
			.oxygen('obligate_anaerobe')
			.cellSize('medium')
			.growthForm('free_living')
			.motility('flagella'),
        GTMaterialIconSet.getByName('microbe_flagella'))

	//#endregion

	//#region Chemolithoautotrophs

	microbe('sulfolobus', 0xED6B01,
		MicrobeProperty.builder('chemolithoautotroph')
			.temperature('thermophile')
			.ph('acidophile')
			.oxygen('obligate_aerobe')
			.cellSize('small')
			.growthForm('free_living')
			.motility('flagella'),
        GTMaterialIconSet.getByName('microbe_flagella'))

	microbe('acidithiobacillus_ferrooxidans', 0x707AE7,
		MicrobeProperty.builder('chemolithoautotroph')
			.temperature('mesophile')
			.ph('acidophile')
			.oxygen('facultative')
			.cellSize('small')
			.growthForm('free_living')
			.motility('pili')
			.resistantTo('copper'),
        GTMaterialIconSet.getByName('microbe_pilis'))

	microbe('gallionella', 0xE83ED4,
		MicrobeProperty.builder('chemolithoautotroph')
			.temperature('mesophile')
			.ph('neutrophile')
			.oxygen('microaerophile')
			.cellSize('small')
			.growthForm('biofilm')
			.motility('flagella')
			.resistantTo('arsenic'),
        GTMaterialIconSet.getByName('microbe_flagella'))

	//#endregion

	//#region Chemoorganoheterotrophs

	microbe('pyrococcus', 0xEF5B56,
		MicrobeProperty.builder('chemoorganoheterotroph')
			.temperature('hyperthermophile')
			.ph('neutrophile')
			.oxygen('obligate_anaerobe')
			.cellSize('small')
			.growthForm('free_living')
			.motility('flagella'),
        GTMaterialIconSet.getByName('microbe_flagella'))

	microbe('psychrobacter', 0xB86FF0,
		MicrobeProperty.builder('chemoorganoheterotroph')
			.temperature('psychrophile')
			.ph('neutrophile')
			.oxygen('obligate_aerobe')
			.cellSize('medium')
			.growthForm('colonial')
			.motility('none'),
        GTMaterialIconSet.getByName('microbe_nonmotile'))

	// produces streptomycin and resist it
	microbe('streptomyces', 0x8DA40C,
		MicrobeProperty.builder('chemoorganoheterotroph')
			.temperature('mesophile')
			.ph('neutrophile')
			.oxygen('obligate_aerobe')
			.cellSize('large')
			.growthForm('filamentous')
			.motility('none')
			.resistantTo('streptomycin'),
        GTMaterialIconSet.getByName('microbe_nonmotile'))

	//#endregion
}