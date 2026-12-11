// priority: 0
"use strict";

/**
 * @param {Internal.RecipesEventJS} event 
 */
function registerTFGSpaceRecipes(event) {

	const allowedCombustibleDims = JsonParser.parseString(JSON.stringify([
		{ type: "gtceu:dimension", dimension: "minecraft:the_nether" },
		{ type: "gtceu:dimension", dimension: "minecraft:overworld" }
	]))

	const combustibleTypes = [
		"gtceu:large_boiler",
		"gtceu:steam_boiler",
		"gtceu:combustion_generator",
		"gtceu:gas_turbine"
	]

	combustibleTypes.forEach(type => {
		event.findRecipes({ type: type }).forEach(recipe => {
			recipe.json.add("recipeConditions", allowedCombustibleDims.deepCopy())
		})
	})

	// Air collector

	event.recipes.gtceu.gas_collector('tfg:nether')
		.circuit(2)
		.outputFluids(Fluid.of('gtceu:air', 10000))
		.dimension('minecraft:the_nether')
		.addCondition(TFGConditions.atmosphere('gtceu:air'))
		.addCondition(TFGConditions.atmosphere('gtceu:air'))
		.duration(200)
		.EUt(16)

	event.recipes.gtceu.gas_collector('tfg:moon')
		.circuit(3)
		.outputFluids(Fluid.of('gtceu:argon', 1))
		.dimension('ad_astra:moon')
		.addCondition(TFGConditions.atmosphere('gtceu:argon'))
		.addCondition(TFGConditions.atmosphere('gtceu:argon'))
		.duration(20*60*30)
		.EUt(16)
		.EUt(16)

	event.recipes.gtceu.gas_collector('tfg:mars')
		.circuit(4)
		.outputFluids(Fluid.of('tfg:mars_air', 10000))
		.dimension('ad_astra:mars')
		.addCondition(TFGConditions.atmosphere('tfg:mars_air'))
		.addCondition(TFGConditions.atmosphere('tfg:mars_air'))
		.duration(2000)
		.EUt(16)
		.EUt(16)

	event.recipes.gtceu.gas_collector('tfg:venus')
		.circuit(5)
		.outputFluids(Fluid.of('tfg:venus_air', 10000))
		.dimension('ad_astra:venus')
		.addCondition(TFGConditions.atmosphere('tfg:venus_air'))
		.addCondition(TFGConditions.atmosphere('tfg:venus_air'))
		.duration(200)
		.EUt(16)


	// Aqueous accumulator -- use adjacentFluids (plural) to avoid rhino ambiguous method issues
	
	event.recipes.tfg.aqueous_accumulator('water')
		.circuit(1)
		.duration(20)
		.EUt(GTValues.VHA[GTValues.ULV])
		.adjacentFluids(["minecraft:water"])
		.outputFluids(Fluid.of("minecraft:water", 1000))
		
	event.recipes.tfg.aqueous_accumulator('sea_water')
		.circuit(2)
		.duration(20)
		.EUt(GTValues.VA[GTValues.ULV])
		.adjacentFluids(["tfc:salt_water"])
		.outputFluids(Fluid.of("tfc:salt_water", 1000))
		
	event.recipes.tfg.aqueous_accumulator('semiheavy_water_mars')
		.circuit(3)
		.dimension('ad_astra:mars')
		.duration(20)
		.EUt(GTValues.VHA[GTValues.ULV])
		.adjacentFluids(["tfg:semiheavy_ammoniacal_water"])
		.outputFluids(Fluid.of("tfg:semiheavy_ammoniacal_water", 1000))

	// 4 and 5 used to be lava, add something else here

	event.recipes.tfg.aqueous_accumulator('spring_water')
		.circuit(6)
		.dimension('minecraft:overworld')
		.dimension('minecraft:the_nether')
		.duration(20)
		.EUt(GTValues.VA[GTValues.LV])
		.adjacentFluids(["tfc:spring_water"])
		.outputFluids(Fluid.of("tfc:spring_water", 1000))

	event.recipes.tfg.aqueous_accumulator('more_water')
		.circuit(7)
		.duration(10)
		.EUt(GTValues.VHA[GTValues.HV])
		.adjacentFluids(["minecraft:water"])
		.outputFluids(Fluid.of("minecraft:water", 16000))
		
}