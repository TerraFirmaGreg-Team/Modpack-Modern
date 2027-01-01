"use strict";

function registerPlaceMatRecipes(event) {

    // Cabinetmaker's Table
    event.recipes.tfc.damage_inputs_shaped_crafting(
        event.recipes.minecraft.crafting_shaped('place_mats:cabinetmaker_table', [
            'CDC',
            'AAA',
            'BEB'
        ], {
            A: 'firmalife:treated_wood',
            B: 'firmalife:treated_lumber',
            C: '#forge:screws/any_bronze',
            D: '#tfc:chisels',
            E: '#forge:tools/mallets',
        })
    ).id('tfg:shaped/cabinetmaker_table');

    event.recipes.gtceu.assembler('tfg:cabinetmaker_table')
        .itemInputs('3x firmalife:treated_wood', '2x firmalife:treated_lumber', '2x #forge:screws/any_bronze')
        .circuit(4)
        .itemOutputs('place_mats:cabinetmaker_table')
        .duration(40)
        .EUt(GTValues.VA[GTValues.ULV]);

    TFGHelpers.registerMaterialInfo('place_mats:cabinetmaker_table', [GTMaterials.Wood, 7, GTMaterials.Wax, 1]);

    // Key
    TFGHelpers.registerMaterialInfo('place_mats:key', [GTMaterials.Copper, 1]);
    addTFCMelting(event, 'place_mats:key', GTMaterials.Copper, 144, 'key');

    // Place Mats
    event.replaceInput({ id: 'place_mats:placemat' },
        'minecraft:heavy_weighted_pressure_plate',
        ['copycats:copycat_wooden_pressure_plate', 'copycats:copycat_stone_pressure_plate']
    );

    const placeMats = Ingredient.of('#place_mats:place_mats').itemIds.toArray().map(String);
    placeMats.forEach(mat => {
        TFGHelpers.registerMaterialInfo(mat, [GTMaterials.Wood, 4, GTMaterials.Zinc, 1]);
    });

};