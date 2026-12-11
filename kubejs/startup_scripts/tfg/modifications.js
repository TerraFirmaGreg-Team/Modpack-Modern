"use strict";

function registerTFGItemModifications(event) {

    event.modify('tfg:fish_roe', item => {
        item.foodProperties = food => {
            food.hunger(2).saturation(2)
        };
    });

    // Prevent grain and flour from being edible.
    global.TFC_GRAINS.forEach(grain => {
        event.modify([
            `tfc:food/${grain.name}_grain`,
            `tfc:food/${grain.name}_flour`
        ], item => {
            item.foodProperties = null;
        });
    });

    // Prevent food items from being edible.
    event.modify([
        'firmalife:food/raw_rice_noodles',
        'firmalife:food/raw_egg_noodles',
    ], item => {
        item.foodProperties = null;
    });

};