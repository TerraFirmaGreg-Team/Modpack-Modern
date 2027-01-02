"use strict";

// Docs: https://github.com/Redeix/PlaceMats/blob/master/docs/wiki/definitions.md
function registerTFGPlacedItemDefinitions(event) {

    //#region Helper Definitions

    /**
     * Creates a standard TFC jar placemat definition.
     * @param {*} event 
     * @param {Internal.item} item Item/Tag the definition applies to.
     * @param {Internal.resourceLocation} modelPath The resource location of the model file.
     */
    global.jarDefinition = function(event, item, modelPath){
        const id = global.linuxUnfucker(item);

        event.register(`tfg:${id}`)
            .item(item)
            .pos(0.28, 0, 0.28)
            .size(0.1875, 0.1875, 0.24)
            .scale(0.6)
            .model(modelPath)
            .layFlat(false)
            .isRotten(cond => {
                cond.tint(-1, '#94DE69')
            });
    };

    /**
     * Creates a standard TFC large jar placemat definition.
     * @param {*} event 
     * @param {Internal.item} item Item/Tag the definition applies to.
     * @param {Internal.resourceLocation} texture The resource location of the model texture.
     */
    global.largeJarDefinition = function(event, item, texture){
        const id = global.linuxUnfucker(item);

        event.register(`tfg:${id}`)
            .item(item)
            .size(0.1875, 0.1875, 0.24)
            .scale(1.2)
            .model('tfg:block/food/jars/large_jar')
            .modelTexture('0', texture)
            .layFlat(false)
            .isRotten(cond => {
                cond.tint(-1, '#94DE69')
            });
    };

    /**
     * Creates a standard TFC thin jar placemat definition.
     * @param {*} event 
     * @param {Internal.item} item Item/Tag the definition applies to.
     * @param {Internal.resourceLocation} jarTexture The resource location of the model jar texture.
     * @param {Internal.resourceLocation} fluidTexture The resource location of the model fluid texture.
     */
    global.thinJarDefinition = function(event, item, jarTexture, fluidTexture){
        const id = global.linuxUnfucker(item);

        event.register(`tfg:${id}`)
            .item(item)
            .size(0.15625, 0.15625, 0.24)
            .scale(1.2)
            .model('tfg:block/food/jars/thin_jar')
            .modelTexture('0', jarTexture)
            .modelTexture('1', fluidTexture)
            .layFlat(false)
            .isRotten(cond => {
                cond.tint(-1, '#94DE69')
            });
    };

    //#endregion
    //#region Registry

    registerTFGFoodPlacedItemDefinitions(event);

    //#endregion
};