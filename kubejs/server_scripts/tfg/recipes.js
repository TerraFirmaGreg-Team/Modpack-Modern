"use strict";

/**
 * 
 * @param {Internal.RecipesEventJS} event 
 */
const registerTFGRecipes = (event) => {
	registerWoodStructRecipes(event)

	registerTFGMaterialRecipes(event)
	registerTFGMoldRecipes(event)
	registerTFGMiscellaneousRecipes(event)
	registerTFGTemporaryRecipes(event)

	registerTFGFoodRecipes(event)
	registerTFGRefrigeratorRecipes(event)
	registerTFGBiomassRecipes(event)
	// Greenhouse needs to register before pisciculture.
	registerTFGGreenhouseRecipes(event)
	registerTFGPiscicultureRecipes(event)

	// TFC stone types
	registerTFCStoneRecipes(event)
	// Non-TFC stone types
	registerTFGRockRecipes(event)
	registerTFGCollapseRecipes(event)
	registerTFGStoneDustRecipes(event)
	registerTFGConcreteRecipes(event)
	registerTFGAsphaltRoadRecipes(event)
	registerTFGAlabasterRecipes(event)
	registerTFGDirtRecipes(event)
	registerTFGSandRecipes(event)

	registerTFGPapermakingRecipes(event)
	registerTFGMedicineRecipes(event)
	registerTFGFishingNetsRecipes(event)
	registerTFGSupportRecipes(event)
	registerTFGVaseRecipes(event)
	registerTFGIceRecipes(event)
	registerTFGBasketRecipes(event)
	registerTFGArrowRecipes(event)
	registerTFGCompostRecipes(event)
	registerTFGClothRecipes(event)
	registerTFGChipboardRecipes(event)
	registerTFGWaxRecipes(event)
	registerTFGRubberRecipes(event)
	registerTFGWoodRecipes(event)
	registerTFGWoodenRecipes(event)
	registerTFGKnappingRecipes(event)
	registerTFGLeatherRecipes(event)
	registerTFGClayRecipes(event)
	registerTFGGlassRecipes(event)
	registerTFGEquipmentRecipes(event)
	registerTFGDyeRecipes(event)
	registerTFGArtisanTableRecipes(event)
	registerTFGKineticRecipes(event)
	registerTFGPlantRecipes(event)

	registerTFGHVMaterialRecipes(event)
	registerTFGMoSiBRecipes(event)

	registerTFGBeneathOreProcRecipes(event)

	registerTFGCasingRecipes(event)
	registerTFGCircuitRecipes(event)
	registerTFGEnderPearlRecipes(event)
	registerTFGMultiblockRecipes(event)
	registerTFGSteamBloomeryRecipes(event)
	registerTFGElectronicComponentsRecipes(event)
	registerTFGBakeliteRecipes(event)
	registerTFGCoilRecipes(event)
	registerTFGBouleRecipes(event)

	registerTFGMicrobialCultivatorBacteria()
	registerTFGMicrobialCultivatorRecipes(event)
	registerTFGEarlyGasRecipes(event)
	registerTFGBoilerRecipes(event)
	registerTFGBiodieselRecipes(event)
	registerTFGNuclearRecipes(event)
	registerTFGSMRAdditives(event)
	registerTFGNuclearComponentsRecipes(event)
	registerTFGSolarRecipes(event)
	registerTFGCoalRecipes(event)
	registerTFGGasBurnerRecipes(event)
	registerTFGPowerGenBalance(event)
	registerTFGPetroChemRecipes(event)
	registerTFGGarnetSandLine(event)
	registerTFGBuddingRecipes(event)
	registerTFGBatteriesRecipes(event)
	registerTFGTierCasingRecipes(event)

	registerTFGZirconiumRecipes(event)
	registerTFGBromineRecipes(event)
	registerTFGTungstenRecipes(event)
	registerTFGAlloyingRecipes(event)
	registerTFGQuartzRecipes(event)

	registerTFGSpaceRecipes(event)
	registerTFGRailgunRecipes(event)
	registerTFGRocketRecipes(event)
	registerTFGSpaceSuitRecipes(event)
	registerTFGInsulationRecipes(event)

	registerTFGBeneathRecipes(event)

	registerTFGMoonRecipes(event)
	registerTFGMoonPlantRecipes(event)
	registerTFGMoonRegolithRecipes(event)

	registerTFGMarsRecipes(event)
	registerTFGMarsIodineRecipes(event)
	registerTFGMarsOstrumRecipes(event)

	registerTFGVenusRecipes(event)
	registerTFGBiochemRecipes(event)

	registerTFGEtchingRecipes(event)
	registerTFGMVMaterialRecipes(event)
	registerTFGGemSlurriesProcessing(event)
	registerTFGChromiumProcessing(event)
	registerTFGPlatlineRecipes(event)

	registerTFGRepairRecipes(event)

	registerTFGMaterialRemovePipesRecipes(event)

	registerTFGPastoralRecipes(event)

	registerTFGMicrobeRecipes(event)
	registerTFGGeyserRecipes(event)
}
