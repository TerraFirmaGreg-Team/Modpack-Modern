// priority: 0
"use strict";

function registerTFGGeyserRecipes(event) {

    // Process: geyser fluid (placeholder Geyser Slurry)
    event.recipes.tfg.geyser_harvester('tfg:geyser_test_process')
        .inputFluids(Fluid.of('tfg:super_heated_vadose_slurry', 1000), Fluid.of('tfg:geothermal_silica_brine', 10))
        .itemOutputs('gtceu:salt_dust')
        .duration(20)
        .EUt(GTValues.VA[GTValues.MV])

    event.recipes.tfg.geyser_harvester('tfg:geyser_test_purge')
        .inputFluids(Fluid.of('tfg:heated_vadose_slurry', 100), Fluid.of('tfg:geothermal_silica_brine', 1))
        .chancedOutput('gtceu:tiny_salt_dust', 100)
        .duration(20)
        .EUt(GTValues.VA[GTValues.MV])
    
}