"use strict";

// Check tfg/definitions.js for definition helper functions.
function registerTFGFoodPlacedItemDefinitions(event) {

    //#region Jars

    global.FOOD_FRUIT.forEach(fruit => {
        // Jams
        if (fruit.genJam) {
            global.jarDefinition(event, `tfg:jar/${fruit.name}`, `tfg:block/food/jam/${fruit.name}`);
            global.jarDefinition(event, `tfg:jar/${fruit.name}_unsealed`, `tfg:block/food/jam/${fruit.name}_unsealed`);
        }
    });

    // Jar of eggs
    global.largeJarDefinition(event, 'tfg:food/jar_of_eggs', 'tfg:block/food/jars/jar_of_eggs');
    
    // Juice
    event.register('tfg:juice')
        .item('tfg:food/juice')
        .size(0.1875, 0.1875, 0.24)
        .scale(1.2)
        .model('tfg:block/food/jars/bottle_jar')
        .modelTexture('0', 'tfg:block/food/jars/bottle_jar')
        .modelTexture('1', 'tfg:block/food/jars/juice')
        .layFlat(false)
        .isRotten(cond => {
            cond.tint(-1, '#94DE69')
        });

    // Yogurt
    global.thinJarDefinition(event, 'tfg:food/yogurt', 'tfg:block/food/jars/yogurt_jar', 'tfg:block/food/jars/yogurt');
    global.thinJarDefinition(event, 'tfg:food/fruit_yogurt', 'tfg:block/food/jars/fruit_yogurt_jar', 'tfg:block/food/jars/fruit_yogurt');

    // Smoothie
    event.register('tfg:smoothie')
        .item('tfg:food/smoothie')
        .size(0.1875, 0.1875, 0.3)
        .scale(1.2)
        .model('tfg:block/food/jars/unbrella_glass')
        .modelTexture('0', 'tfg:block/food/jars/smoothie_glass')
        .modelTexture('1', 'tfg:block/food/jars/smoothie')
        .layFlat(false)
        .isRotten(cond => {
            cond.tint(-1, '#94DE69')
        });

    // Fruitade
    event.register('tfg:fruitade')
        .item('tfg:food/fruitade')
        .size(0.1875, 0.1875, 0.27)
        .scale(1.2)
        .model('tfg:block/food/jars/pitcher')
        .modelTexture('0', 'tfg:block/food/jars/pitcher')
        .modelTexture('1', 'tfg:block/food/jars/juice')
        .layFlat(false)
        .isRotten(cond => {
            cond.tint(-1, '#94DE69')
        });

    //#endregion
};