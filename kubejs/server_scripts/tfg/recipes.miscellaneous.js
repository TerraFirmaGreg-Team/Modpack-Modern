// priority: 0
"use strict";

/**
 * 
 * @param {Internal.RecipesEventJS_} event 
 */
function registerTFGMiscellaneousRecipes(event) {

	//Moss
	event.replaceInput({ input: 'minecraft:vine' }, 'minecraft:vine', '#tfc:moss')

	// Universal Circuit
	global.UNIVERSAL_CIRCUIT_TIERS.forEach(tier => {
		event.shapeless(Item.of(`tfg:${tier}_universal_circuit`, 1), [Ingredient.of([`#gtceu:circuits/${tier}`]).subtract([`tfg:${tier}_universal_circuit`])]
		).id(`universal_circuits_${tier}`);
	});

	// Armor stands
	event.shapeless('1x tfg:armor_stand_arms', [
		'minecraft:armor_stand'
	]).id(`tfg:shapeless/armor_stand_arms`)

	event.shapeless('1x minecraft:armor_stand', [
		'tfg:armor_stand_arms'
	]).id(`tfg:shapeless/armor_stand`)

	// Piglin disguise
	event.recipes.tfc.sewing(
		'1x tfg:piglin_disguise',
		[
			0, 0, 0, 0, 0, 0, 0, 0, 0,
			0, 1, 1, 0, 0, 0, 1, 1, 0,
			0, 1, 1, 1, 0, 1, 1, 1, 0,
			0, 0, 1, 1, 0, 1, 1, 0, 0,
			0, 0, 1, 1, 0, 1, 1, 0, 0
		], [
		1, 1, 1, 1, 1, 1, 1, 1,
		1, 0, 1, 0, 0, 1, 0, 1,
		1, -1, 0, 0, 0, 0, -1, 1,
		1, -1, 0, 0, 0, 0, -1, 1
	]
	).id('tfg:sewing/piglin_disguise')
    
	event.recipes.gtceu.assembler('tfg:piglin_disguise')
		.itemInputs('2x #tfc:sewing_light_cloth', '2x #tfc:sewing_dark_cloth', '3x #forge:string')
		.itemOutputs('tfg:piglin_disguise')
		.EUt(GTValues.VA[GTValues.ULV])
		.duration(200)
        .circuit(2)

    // Player Head
    event.recipes.tfc.sewing(
        '1x minecraft:player_head',
        [
            0,0,0,0,0,0,0,0,0,
            0,0,0,1,0,1,0,0,0,
            0,0,0,1,0,1,0,0,0,
            0,0,1,1,0,1,1,0,0,
            0,0,0,0,0,0,0,0,0
        ],
        [
            1, 1, 1,-1,-1, 1, 1, 1,
            1,-1, 1, 0, 0, 1,-1, 1,
            1, 1, 1, 0, 0, 1, 1, 1,
           -1,-1, 0, 0, 0, 0,-1,-1
        ]
    ).id('tfg:sewing/player_head');

	event.recipes.gtceu.assembler('tfg:player_head')
		.itemInputs('2x #tfc:sewing_light_cloth', '1x #tfc:sewing_dark_cloth', '2x #forge:string')
		.itemOutputs('minecraft:player_head')
		.EUt(GTValues.VA[GTValues.ULV])
		.duration(200)
        .circuit(3)


	//Trowel
	event.shaped('tfg:trowel', [
		'DBC',
		'AA ',
		'   '
	], {
		A: ChemicalHelper.get(TagPrefix.plate, GTMaterials.Invar, 1),
		B: '#forge:screws',
		C: '#tfc:lumber',
		D: '#forge:tools/screwdrivers'
	}).id('tfg:shaped/trowel')

	event.recipes.gtceu.assembler('tfg:assembler/trowel')
		.itemInputs(ChemicalHelper.get(TagPrefix.plate, GTMaterials.Invar, 2), '1x #forge:screws', '1x #tfc:lumber')
		.itemOutputs('1x tfg:trowel')
		.duration(40)
		.circuit(4)
		.EUt(GTValues.VA[GTValues.ULV])

	// Etching Tip
	event.recipes.tfc.damage_inputs_shapeless_crafting(event.recipes.minecraft.crafting_shapeless('tfg:etching_diamond_tip', [
		'#forge:tools/hammers',
		'#tfc:chisels',
		'minecraft:diamond'
	]));

	event.replaceInput({ id: "minecraft:jukebox" }, 'minecraft:diamond', 'tfg:etching_diamond_tip');

	// Interplanetary ae2 card
	event.recipes.gtceu.assembler('tfg:wireless_card')
		.itemInputs(
			'ae2:advanced_card',
			'4x ae2:wireless_booster',
			'ae2:cell_component_16k',
			'2x ae2:wireless_receiver',
			'2x gtceu:ev_emitter',
			'#forge:exquisite_gems/fluix',
			'2x #forge:plates/ruthenium')
		.inputFluids(Fluid.of('gtceu:epoxy', 144))
		.itemOutputs('tfg:wireless_card')
		.duration(300)
		.EUt(GTValues.VA[GTValues.EV])

	// Replace bronze drums & crates with a tag containing the 3 different bronzes
	// NOTE: A better way to do this would be to overwrite GTCraftingComponents.CRATE and GTCraftingComponents.DRUM in crafting_components.js, but tags seem to get populated after the recipes get registed, so...
	event.replaceInput({ input: 'gtceu:bronze_crate' }, 'gtceu:bronze_crate', '#tfg:any_bronze_crate')
	event.replaceInput({ input: 'gtceu:bronze_drum' , not: { id: 'gtceu:shapeless/drum_nbt_bronze' }}, 'gtceu:bronze_drum', '#tfg:any_bronze_drum')

	//#region RNR Paving Cart
	const rubber_types = [
		{ fluid: 'styrene_butadiene_rubber', quantity: 144 },
		{ fluid: 'silicone_rubber', quantity: 288 },
		{ fluid: 'rubber', quantity: 576 }
	];
	rubber_types.forEach((rubber) => {
		event.recipes.gtceu.assembler(`tfg:cobalt_brass_wheel/${rubber.fluid}`)
			.itemInputs(
				ChemicalHelper.get(TagPrefix.rod, GTMaterials.CobaltBrass, 8),
				Ingredient.of('firmaciv:rope_coil'),
				Ingredient.of('#forge:screws/any_bronze').withCount(4)
			)
			.inputFluids(Fluid.of(`gtceu:${rubber.fluid}`, rubber.quantity))
			.itemOutputs('tfg:cobalt_brass_wheel')
			.duration(20 * 10)
			.EUt(GTValues.VA[GTValues.LV])
	});
	TFGHelpers.registerMaterialInfo('tfg:cobalt_brass_wheel', [GTMaterials.Rubber, 1, GTMaterials.CobaltBrass, 4]);

	event.recipes.create.mechanical_crafting('tfg:cobalt_brass_wheel', [
		'  D  ',
		'CAAAC',
		'DABAD',
		'CAAAC',
		'  D  '

	], {
		A: '#forge:rods/cobalt_brass',
		B: 'firmaciv:rope_coil',
		C: '#forge:screws/any_bronze',
		D: '#forge:plates/rubber'
	}).id('tfg:mechanical_crafter/cobalt_brass_wheel')

	const mattock_types = ['red', 'blue'];
	mattock_types.forEach((type) => {
		event.recipes.gtceu.assembler(`tfg:rnr_plow/${type}_steel`)
			.itemInputs(
				ChemicalHelper.get(TagPrefix.rodLong, GTMaterials.CobaltBrass, 1),
				ChemicalHelper.get(TagPrefix.rodLong, GTMaterials.TreatedWood, 2),
				ChemicalHelper.get(TagPrefix.plate, GTMaterials.Invar, 4),
				ChemicalHelper.get(TagPrefix.spring, GTMaterials.Steel, 2),
				Ingredient.of('tfg:cobalt_brass_wheel').withCount(2),
				Ingredient.of('create:chute').withCount(1),
				Ingredient.of(`#forge:mattock_heads/${type}_steel`).withCount(3)
			)
			.itemOutputs('tfg:rnr_plow')
			.duration(20 * 60)
			.EUt(GTValues.VA[GTValues.LV])

		event.recipes.create.mechanical_crafting('tfg:rnr_plow', [
			' B B ',
			'ECACE',
			'DCFCD',
			' GGG '
		], {
			A: '#forge:rods/long/cobalt_brass',
			B: '#forge:rods/long/treated_wood',
			C: '#forge:plates/invar',
			D: '#forge:springs/steel',
			E: 'tfg:cobalt_brass_wheel',
			F: 'create:chute',
			G: `#forge:mattock_heads/${type}_steel`
		}).id(`tfg:mechanical_crafter/rnr_plow/${type}_steel`)
	});
	TFGHelpers.registerMaterialInfo('tfg:rnr_plow', [GTMaterials.CobaltBrass, 9, GTMaterials.Invar, 4, GTMaterials.Steel, 2, GTMaterials.WroughtIron, 3, GTMaterials.TreatedWood, 2]);

	//#endregion

	// Rotten Voiding Cover
	event.shapeless('tfg:rotten_voiding_cover', ['gtceu:item_voiding_cover', 'tfc:rotten_compost'])
		.id('tfg:shapeless/rotten_voiding_cover')

	//#region Struts and Girders

	const STRUT_AND_GIRDER_METALS = [
		{ metal: 'copper', amount: 4, recycle: GTMaterials.Copper, yield: 0.25 },
		{ metal: 'zinc', amount: 4, recycle: GTMaterials.Zinc, yield: 0.25 },
		{ metal: 'brass', amount: 4, recycle: GTMaterials.Brass, yield: 0.25 },
		{ metal: 'tin_alloy', amount: 4, recycle: GTMaterials.TinAlloy, yield: 0.25 },
		{ metal: 'wrought_iron', amount: 8, recycle: GTMaterials.WroughtIron, yield: 0.125 },
		{ metal: 'steel', amount: 8, recycle: GTMaterials.Steel, yield: 0.125 }
	]

	STRUT_AND_GIRDER_METALS.forEach(material => {
		// Girder
		if(material.metal != 'steel') {
			event.stonecutting(`${material.amount}x tfg:girder/beam/${material.metal}`, `#forge:ingots/${material.metal}`)
			TFGHelpers.registerMaterialInfo(`tfg:girder/beam/${material.metal}`, [material.recycle, material.yield])
		}
		
		// Truss
		event.stonecutting(`${material.amount}x tfg:girder/truss/${material.metal}`, `#forge:ingots/${material.metal}`)
		TFGHelpers.registerMaterialInfo(`tfg:girder/truss/${material.metal}`, [material.recycle, material.yield])

		// Girder Strut
		event.stonecutting(`${material.amount}x tfg:strut/beam/${material.metal}`, `#forge:ingots/${material.metal}`)
		TFGHelpers.registerMaterialInfo(`tfg:strut/beam/${material.metal}`, [material.recycle, material.yield])

		// Truss Strut
		event.stonecutting(`${material.amount}x tfg:strut/truss/${material.metal}`, `#forge:ingots/${material.metal}`)
		TFGHelpers.registerMaterialInfo(`tfg:strut/truss/${material.metal}`, [material.recycle, material.yield])
		
		// Wood
		if (material.metal != 'steel') {
		const braceName = material.metal === 'wrought_iron' ? 'metal' : material.metal
		event.shaped(`4x tfg:girder/wood/${braceName}_brace`, [
			'ABA',
			' B ',
			'ABA'
		], {
				A: `#forge:bolts/${material.metal}`,
				B: '#tfc:lumber'
		}).id(`tfg:shaped/girder/wood/${braceName}_brace`)
		TFGHelpers.registerMaterialInfo(`tfg:girder/wood/${braceName}_brace`, [material.recycle, 0.125, GTMaterials.Wood, 0.125])			
		}

		// Wood Strut
		if (material.metal != 'steel') {
		const braceName = material.metal === 'wrought_iron' ? 'metal' : material.metal
		event.shaped(`4x tfg:strut/wood/${braceName}_brace`, [
			'BA ',
			'ABA',
			' AB'
		], {
				A: `#forge:bolts/${material.metal}`,
				B: '#tfc:lumber'
		}).id(`tfg:shaped/strut/wood/${braceName}_brace`)
		TFGHelpers.registerMaterialInfo(`tfg:strut/wood/${braceName}_brace`, [material.recycle, 0.125, GTMaterials.Wood, 0.125])			
		}
	})

	// Rope Braced
	event.shaped('8x tfg:girder/wood/rope_brace', [
		'ABA',
		' B ',
		'ABA'
	], {
		A: '#tfg:burlap_fiber',
		B: '#tfc:lumber'
	}).id('tfg:shaped/girder/wood/rope_brace')
	TFGHelpers.registerMaterialInfo('tfg:girder/wood/rope_brace',  [ GTMaterials.Wood, 0.125])
	event.shaped('8x tfg:strut/wood/rope_brace', [
		'BA ',
		'ABA',
		' AB'
	], {
		A: '#tfg:burlap_fiber',
		B: '#tfc:lumber'
	}).id('tfg:shaped/strut/wood_beam/rope_brace')
	TFGHelpers.registerMaterialInfo('tfg:strut/wood/rope_brace',  [ GTMaterials.Wood, 0.125])
	event.shaped('16x tfg:girder/wood/rope_brace', [
		' BA',
		' B ',
		' B '
	], {
		A: 'firmaciv:rope_coil',
		B: '#tfc:lumber'
	}).id('tfg:shaped/girder/wood/rope_brace_coil')
	event.shaped('16x tfg:strut/wood/rope_brace', [
		'BA ',
		' B ',
		'  B'
	], {
		A: 'firmaciv:rope_coil',
		B: '#tfc:lumber'
	}).id('tfg:shaped/strut/wood_beam/rope_brace_coil')

	//#endregion
		
	// Silk thread
	event.recipes.tfc.damage_inputs_shapeless_crafting(
		event.shapeless('minecraft:string', [			
			'4x tfg:silk_fibers',
			'#tfg:tools/spindles'
		]).id('tfg:shapeless/silk_fibers_to_thread'))

	event.recipes.gtceu.wiremill('tfg:silk_fiber_thread')
		.itemInputs('4x tfg:silk_fibers')
		.itemOutputs('minecraft:string')
		.duration(80)
		.EUt(4)

	// Prismatic Spray Can

	event.recipes.gtceu.assembler('tfg:chemical_prismatic_dye')
		.itemInputs(
			Item.of('gtceu:chemical_red_dye',16),
			Item.of('gtceu:chemical_yellow_dye',16),
			Item.of('gtceu:chemical_green_dye',16),
			Item.of('gtceu:chemical_blue_dye',16),
			Item.of('gtceu:chemical_brown_dye', 16),
			Item.of('gtceu:chemical_white_dye', 16),
			Item.of('gtceu:chemical_black_dye', 16),
			Item.of('glow_ink_sac',16)
			)
		.itemOutputs('tfg:chemical_prismatic_dye')
		.duration(20*15)
		.EUt(GTValues.VA[GTValues.MV])

	event.recipes.gtceu.extractor('tfg:chemical_prismatic_fluid')
		.itemInputs(Item.of('tfg:chemical_prismatic_dye', 1))
		.outputFluids(Fluid.of('tfg:prismatic_paint', 1000))
		.duration(20*30)
		.EUt(GTValues.VA[GTValues.MV])

	event.recipes.gtceu.assembler('tfg:chemical_prismatic_spraycan')
    .itemInputs(
        Item.of('gtceu:empty_spray_can', 1),
        Item.of('gtceu:solvent_spray_can', 1),
        Item.of('gtceu:double_vanadium_steel_plate', 1)
    )
    .itemOutputs(
        Item.of('tfg:chameleon_spray_can', 1, '{Fluid:{Amount:0,FluidName:"tfg:prismatic_paint"},color:-1}')
    )
    .duration(20 * 30)
    .EUt(GTValues.VA[GTValues.MV])

	// AE2 Storage Provider Items

	event.shapeless('tfg:storage_provider', ['tfg:cable_storage_provider'])
		.id('tfg:shapeless/storage_provider')

	event.shapeless('tfg:cable_storage_provider', ['tfg:storage_provider'])
		.id('tfg:shapeless/cable_storage_provider')

	event.recipes.gtceu.assembler('tfg:order_terminal')
    .itemInputs(
        Ingredient.of('#ae2:illuminated_panel', 1),
        Item.of('gtceu:steel_rod', 2),
        Ingredient.of('#gtceu:circuits/hv', 1),
		Item.of('gtceu:steel_plate', 2),
		Item.of('tfg:storage_provider')
    )
    .itemOutputs(
        Item.of('tfg:order_terminal')
    )
    .duration(20 * 5)
    .EUt(GTValues.VA[GTValues.MV])

	event.recipes.gtceu.assembler('tfg:wireless_order_terminal')
        .itemInputs(
            '2x #gtceu:batteries/ev',
            'ae2:wireless_terminal',
            'tfg:order_terminal',
            '2x gtceu:ev_sensor',
            'gtceu:ev_emitter',
            '2x #forge:rods/ultimet')
        .itemOutputs('tfg:wireless_order_terminal')
        .duration(300)
        .EUt(GTValues.VA[GTValues.EV])
		.addMaterialInfo(true)

	event.recipes.gtceu.assembler('tfg:storage_provider_earth')
		.itemInputs(
			'gtceu:hv_electric_motor',
			'4x #forge:rods/long/stainless_steel',
			'6x #forge:plates/stainless_steel',
			'4x ae2:annihilation_core',
			'4x ae2:formation_core')
		.inputFluids(Fluid.of('tfg:cryogenized_fluix', 144))
		.itemOutputs('tfg:storage_provider')
		.duration(20 * 30)
		.EUt(GTValues.VA[GTValues.HV])
		.cleanroom(CleanroomType.CLEANROOM)

	function requiresOxygenation(recipe) { TFGRecipeSchemaBindings.isOxygenated(recipe, true) }

	requiresOxygenation(
	event.recipes.gtceu.me_assembler('tfg:storage_provider_mv_moon')
		.itemInputs(
			'gtceu:mv_electric_motor',
			'4x #forge:rods/long/aluminium',
			'4x #forge:plates/aluminium',
			'1x ae2:annihilation_core',
			'1x ae2:formation_core')
		.inputFluids(Fluid.of('tfg:cryogenized_fluix', 144))
		.itemOutputs('1x tfg:storage_provider')
		.duration(20 * 10)
		.EUt(GTValues.VA[GTValues.MV])
		.dimension('ad_astra:moon')
		.circuit(3))

	// IV Moon
	requiresOxygenation(
	event.recipes.gtceu.me_assembler('tfg:storage_provider_iv_moon')
		.itemInputs(
			'gtceu:iv_electric_motor',
			'4x #forge:rods/long/tungsten_steel',
			'4x #forge:plates/tungsten_steel',
			'1x ae2:annihilation_core',
			'1x ae2:formation_core')
		.inputFluids(Fluid.of('tfg:cryogenized_fluix', 144 * 8), Fluid.of('gtceu:argon', 144))
		.itemOutputs('8x tfg:storage_provider')
		.duration(20 * 900)
		.EUt(GTValues.VA[GTValues.IV])
		.dimension('ad_astra:moon')
		.circuit(3))
	
}
