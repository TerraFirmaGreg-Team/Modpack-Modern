// priority: 1
"use strict";

/**
 * @param {TagEvent.Item} item
 */
ServerEvents.tags('item', event => {
	registerAdAstraItemTags(event)
	registerAE2ItemTags(event)
	registerAFCItemTags(event)
	registerAliencraftItemTags(event)
	registerArthropocolypseItemTags(event)
	registerBeneathItemTags(event)
	registerComputerCraftItemTags(event)
	registerConstructionWandItemTags(event)
	registerCopycatsItemTags(event)
	registerCreateItemTags(event)
	registerCreateAdditionsItemTags(event)
	registerCreateConnectedItemTags(event)
	registerCreateDecoItemTags(event)
	registerCreateFluidLogisticsItemTags(event)
	registerCreateSteamPoweredItemTags(event)
	registerCreateStockBridgeItemTags(event)
	registerDomumOrnamentumItemTags(event)
	registerDiggerHelmetItemTags(event)
	registerEndermanOverhaulItemTags(event)
	registerEveryCompatItemTags(event)
	registerExposureItemTags(event)
	registerFirmaCivItemTags(event)
	registerFirmaLifeItemTags(event)
	registerFowlPlayItemTags(event)
	registerFramedBlocksItemTags(event)
	registerFTBQuestsItemTags(event)
	registerGreateItemTags(event)
	registerGTCEUItemTags(event)
	registerGregpacksItemTags(event)
	registerImmersiveVehiclesItemTags(event)
	registerJelliesItemTags(event)
	registerJoyOfPaintingItemTags(event)
	registerMacawsForTFCItemTags(event)
	registerMinecraftItemTags(event)
	registerModernMarkingsItemTags(event)
	registerMoreRedItemTags(event)
	registerMTSItemTags(event)
	registerHotOrNotItemTags(event)
	registerPrimitiveCreaturesItemTags(event)
	registerRailWaysItemTags(event)
	registerRealmRpgItemTags(event)
	registerRnrItemTags(event)
	registerSoulboundItemTags(event)
	registerSNSItemTags(event)
	registerSpeciesItemTags(event)
	registerTACZItemTags(event)
	registerTFCAmbientalItemTags(event)
	registerTFCChannelCastingItemTags(event)
	registerTFCItemTags(event)
	registerTFCScrapingKnivesItemTags(event)
	registerTFGItemTags(event)
	registerTFGNuclearItemTags(event)
    registerTFCLunchboxItemTags(event)
	registerVintageImprovementsItemTags(event)
	registerWABItemTags(event)
})

/**
 * Событие регистрации блок-тэгов.
 */
ServerEvents.tags('block', event => {
	registerWoodStructBlockTags(event);
	registerAdAstraBlockTags(event)
	registerAE2BlockTags(event)
	registerBeneathBlockTags(event)
	registerBlockRunnerBlockTags(event)
	registerComputerCraftBlockTags(event)
	registerCreateBlockTags(event)
	registerCreateDecoBlockTags(event)
	registerDomumOrnamentumBlockTags(event)
	registerEndermanOverhaulBlockTags(event)
	registerFirmaLifeBlockTags(event)
	registerFowlPlayBlockTags(event)
	registerGTCEUBlockTags(event)
	registerImmersiveVehiclesBlockTags(event)
	registerGTCablesBlockTags(event)
	registerMinecraftBlockTags(event)
	registerRailWaysBlockTags(event)
	registerRealmRpgBlockTags(event)
	registerRnrBlockTags(event)
	registerSpeciesBlockTags(event)
	registerTACZBlockTags(event)
	registerTFCBlockTags(event)
	registerTFGBlockTags(event)
	registerTFGBlockTagsNuclear(event)
	registerVintageImprovementsBlockTags(event)
	registerWABBlockTags(event)
})

/**
 * Событие регистрации жидкость-тэгов.
 */
ServerEvents.tags('fluid', event => {
	registerAFCFluidTags(event)
	registerAdAstraFluidTags(event)
	registerAliencraftFluidTags(event)
	registerCreateFluidTags(event)
	registerCreateAdditionsFluidTags(event)
	registerCreateSteamPoweredFluidTags(event)
	registerGTCEUFluidTags(event)
	registerGreateFluidTags(event)
	registerHotOrNotFluidTags(event)
	registerFirmaLifeFluidTags(event)
	registerTFCFluidTags(event)
	registerTFCChannelCastingFluidTags(event)
	registerTFGFluidTags(event)
	registerTFGFluidTagsNuclear(event)
	registerVintageImprovementsFluidTags(event)
})

ServerEvents.tags('worldgen/configured_feature', event => {
	registerTFGConfiguredFeatures(event)
})

/**
 * Событие регистрации тегов структур.
 */
ServerEvents.tags('worldgen/placed_feature', event => {
	// Remove default veins
	event.removeAll('tfc:in_biome/veins')

	registerTFGPlacedFeatures(event)
})

ServerEvents.tags('worldgen/biome', event => {
	registerAdAstraBiomeTags(event)
	registerCosyCrittersBiomeTags(event)
	registerCreatePickyWheelsBiomeTags(event)
	registerFowlPlayBiomeTags(event)
	registerTFGBiomeTags(event)
	registerRealmRpgBiomeTags(event)
	registerWansAncientBeastsBiomeTags(event)
})

ServerEvents.tags('entity_type', event => {
	registerWoodStructEntityTags(event);
	registerFowlPlayEntityTags(event)
	registerJelliesEntityTags(event)
	registerImmersiveVehiclesEntityTags(event)
	registerOpposingForceEntityTags(event);
	registerTFGEntityTypeTags(event)
	registerWABEntityTypeTags(event)
})

ServerEvents.tags('block_entity_type', event => {
	registerCraftingStationBlockEntityTags(event)
})

/**
 * Событие регистрации датапаков (Здесь можно регистрировать теги, данные, рецепты, общий метод короче).
 * Срабатывает до инициализации рецептов, но после тегов.
 */
ServerEvents.highPriorityData(event => {
	registerComputerCraftData(event)
})

/**
 * Событие регистрации датапаков для TFC (Здесь можно регистрировать теги, данные, рецепты, общий метод короче).
 * Срабатывает до инициализации рецептов, но после тегов.
 */
TFCEvents.data(event => {
	registerTFCDataForAdAstra(event);
	registerTFCDataForArborFirmaCraft(event)
	registerTFCDataForChalk(event);
	registerTFCDataForChimes(event);
	registerTFCDataForCreateAddition(event);
	registerCreateDecoData(event);
	registerTFCDataForFirmalife(event)
	registerTFCDataForGTCEU(event)
	registerTFCDataForImmersiveVehicles(event);
	registerTFCDataForMinecraft(event)
	registerTFCDataForSophisticatedBackpacks(event)
	registerTFCDataForTACZ(event)
	registerTFCDataForTFC(event)
	registerTFCDataForTFCBetterBF(event)
	registerTFCDataForTFCLunchbox(event)
	registerTFCDataForTFG(event)
	registerTFCDataForWaterFlasks(event)
	registerTFCDataForRailways(event)
	registerJelliesData(event)
	registerWABData(event)
	registerSpeciesData(event)
	registerArthropocolypseTFCData(event)
	registerAliencraftTFCData(event)
	registerOpposingForceTFCData(event)
	registerGregpacksData(event)
})

/**
 * Событие регистрации лут-тейблов.
 * Срабатывает до инициализации рецептов, но после датапаков и тегов.
 */
LootJS.modifiers((event) => {
	registerAdAstraLoots(event)
	registerAliencraftLoots(event)
	registerArthropocolypseLoots(event)
	registerBeneathLoots(event)
	registerOpposingForceLoots(event)
	registerTFGRockLoots(event)
	registerTFGOreLoots(event)
	registerMinecraftLoots(event)
	registerLootrLoots(event)
	registerPrimitiveCreaturesLoots(event)
	registerSpeciesLoots(event)
	registerTFCLoots(event)
	registerTFGLoots(event)
	registerWoodStructLoot(event)
	registerWansAncientBeastsLoots(event)
});

/**
 * Событие регистрации рудных жил.
 * Не представляю когда срабатывает, но явно после тегов и датапаков.
 */
GTCEuServerEvents.oreVeins(event => {
	event.removeAll()
})

GTCEuServerEvents.fluidVeins(event => {
	registerGTCEUBedrockFluidVeins(event)
})


/**
 * Событие регистрации рецептов.
 * Срабатывает после инициализации датапаков и тегов.
 */
ServerEvents.recipes(event => {
	registerAdAstraRecipes(event)
	registerAdvancedPeripheralsRecipes(event)
	registerAlekishipsRecipes(event)
	registerAliencraftRecipes(event)
	registerAE2Recipes(event)
	registerAFCRecipes(event)
	registerArthropocolypseRecipes(event)
	registerAE2InsertExportCardRecipes(event)
	registerAE2NetworkAnalyzerRecipes(event)
	registerAE2WTLibRecipes(event)
	registerBeneathRecipes(event)
	registerBuildingGadgetsRecipes(event)
	registerChalkRecipes(event);
	registerChimesRecipes(event);
	registerComfortsRecipes(event);
	registerComputerCraftRecipes(event)
	//registerCccBridgeRecipes(event)
	registerConstructionwandRecipes(event)
	registerCreateRecipes(event)
	registerCreateAdditionsRecipes(event)
	registerCreateConnectedRecipes(event)
	registerCreateCopycatsRecipes(event)
	registerCreatedecoRecipes(event)
	registerCreateExtraGaugesRecipes(event)
	registerCreateFactoryControllerRecipes(event)
	registerCreateFluidLogisticsRecipes(event)
	registerCreateHorsePowerBlockRecipes(event)
	registerCreateHypertubeRecipes(event)
	registerCreateSoundOfSteamRecipes(event)
	registerCreateSteamPoweredRecipes(event)
	registerCreateStockBridgeRecipes(event)
	registerDeaFissionRecipes(event)
	registerDiggerHelmetRecipes(event)
	registerDomumOrnamentumRecipes(event)
	registerEndermanOverhaulRecipes(event)
	registerEveryCompatRecipes(event)
	registerExtendedAE2Recipes(event)
	registerExpandedAE2Recipes(event)
	registerExposureRecipes(event)
	registerEtchedRecipes(event)
	registerFirmaCivRecipes(event)
	registerFirmaLifeRecipes(event)
	registerFramedBlocksRecipes(event)
	registerFTBQuestsRecipes(event)
	registerGrapplingHookRecipes(event);
	registerGreateRecipes(event)
	registerGTCEURecipes(event);
	registerGTCEUTerminalRecipes(event)
	registerGTCablesRecipes(event)
	registerGTModernUtilitiesRecipes(event)
	registerGregpacksRecipes(event)
	registerHandGliderRecipes(event)
	registerHotOrNotRecipes(event)
	registerImmersiveAircraftRecipes(event)
	registerImmersiveVehiclesRecipes(event)
	registerJelliesRecipes(event)
	registerJoyOfPaintingRecipes(event)
	registerMatterManipulatorRecipes(event)
	registerMacawsForTFCRecipes(event)
	registerMeasurementsRecipes(event)
	registerMegaCellsRecipes(event)
	registerMERequesterRecipes(event)
	registerMinecraftRecipes(event)
	registerMineColoniesRecipes(event)
	registerModernMarkingRecipes(event)
	registerMoreRedRecipes(event)
	registerOpposingForceRecipes(event)
	registerPrimitiveCreaturesRecipes(event)
	registerRailWaysRecipes(event)
	registerRailwaysNavigatorRecipes(event)
	registerRnrRecipes(event)
	registerSandwormRecipes(event)
	registerSophisticatedBackpacksRecipes(event)
	registerSoulboundRecipes(event)
	registerSimplylightRecipes(event)
	registerSNSRecipes(event)
	registerSpeciesRecipes(event)
	registerTACZRecipes(event)
	registerTFCRecipes(event)
	registerTFCBetterBFRecipes(event)
	registerTFCLunchBoxRecipes(event)
	registerTFCGroomingStationRecipes(event)
	registerTFGRecipes(event)
	registerTFCAmbientalRecipes(event)
	registerTFCTextileRecipes(event)
	registerToolBeltRecipes(event)
	registerVintageImprovementsRecipes(event)
	registerViaRomanaRecipes(event)
	registerWaterFlasksRecipes(event)
	registerWABRecipes(event)
	registerTFCScrapingKnivesRecipes(event)
	registerTFGCircuitBoardsRecipes(event)
})

TaCZServerEvents.gunIndexLoad((event) => {
	gunIndexLogic(event)
})

TaCZServerEvents.ammoIndexLoad((event) => {
	ammoIndexLogic(event)
})

TaCZServerEvents.attachmentIndexLoad((event) => {
	attachmentIndexLogic(event)
})

TaCZServerEvents.gunDataLoad((event) => {
	gunDataLogic(event)
})

TaCZServerEvents.attachmentDataLoad((event) => {
	attachmentDataLogic(event)
})
