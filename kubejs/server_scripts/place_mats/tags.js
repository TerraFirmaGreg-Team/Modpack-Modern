"use strict";

/*
- `#place_mats:place_mat_blacklist`: Prevents items from being placeable in PlaceMat zones.
- `#place_mats:cabinet_maker_material_blacklist`: Prevents items from being usable as texture suppliers in the Cabinetmaker's Table.
*/

function registerPlaceMatItemTags(event) {

    global.PLACE_MAT_BLACKLIST.forEach(item => {
	    event.add('place_mats:place_mat_blacklist', item);
    });

    global.CABINET_MAKER_MATERIAL_BLACKLIST.forEach(item => {
	    event.add('place_mats:cabinet_maker_material_blacklist', item);
    });
};