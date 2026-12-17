// priority: 0
"use strict";

const registerTFCDataForTFC = (event) => {
	registerTFCHeats(event)
	registerTFCFuels(event)
	registerTFCLampFuels(event)
	registerTFCFertilizers(event)
	registerTFCKnappingTypes(event)
}


const registerTFCHeats = (event) => {

	// Ведро из синей стали
	event.itemHeat('tfc:metal/bucket/blue_steel', 1.429, 924, 1232)

	// Ведро из красной
	event.itemHeat('tfc:metal/bucket/red_steel', 1.429, 924, 1232)

	// Seaweed and Kelp
	event.itemHeat('tfc:groundcover/seaweed', 1.0, null, null)
	event.itemHeat('tfc:plant/leafy_kelp', 1.0, null, null)
	event.itemHeat('tfc:plant/winged_kelp', 1.0, null, null)
	
	// Baked Potato
	event.itemHeat('tfc:food/baked_potato', 1.0, null, null)

	// Soybean
	event.itemHeat('tfc:food/soybean', 1.0, null, null)

	event.itemHeat('#tfc:kaolin_blocks', 3.0, null, null)
}


const registerTFCFuels = (event) => {
	event.fuel('tfg:dried_peat_brick', 627, 750, 0.7)

	event.fuel('patchouli:guide_book', 50, 199, 0.7)
	event.fuel('ftbquests:book', 50, 199, 0.7)
	event.fuel('tfc:wool', 150, 199, 0.7)
	event.fuel('primitive_creatures:grh', 150, 199, 0.7)
	event.fuel('tfc:straw', 150, 199, 0.7)
	event.fuel('#tfc:moss', 150, 199, 0.7)
	event.fuel('beneath:crimson_straw', 150, 199, 0.7)
	event.fuel('beneath:warped_straw', 150, 199, 0.7)
	event.fuel('tfg:groundcover/palm_husk', 150, 199, 0.7)
	event.fuel('tfg:plant/moss_campion', 150, 199, 0.7)
	event.fuel('tfg:plant/elegant_sunburst_lichen', 150, 199, 0.7)
	event.fuel('tfc:blubber', 400, 650, 0.4)

	event.fuel('gtceu:coke_gem', 1415, 4400, 1.0)
	event.fuel('gtceu:coke_dust', 1415, 1200, 0.95)

	event.fuel('beneath:cursecoal', 1540, 2200, 1.0)

	event.fuel('gtceu:charcoal_block', 1350, 1800 * 9, 1.0)
	event.fuel('gtceu:charcoal_dust', 1350, 600, 1.0)

	event.fuel('minecraft:coal_block', 1415, 2200 * 9, 1.0)
	event.fuel('gtceu:flawless_coal_gem', 1415, 1900 * 2, 1.0)
	event.fuel('gtceu:exquisite_coal_gem', 1415, 1900 * 4, 1.0)

	event.fuel('gtceu:coal_dust', 1415, 600, 0.85)
	event.fuel('gtceu:small_coal_dust', 1415, 600 / 4, 0.85)
	event.fuel('gtceu:tiny_coal_dust', 1415, 600 / 9, 0.85)
}


const registerTFCLampFuels = (event) => {
	event.lampFuel('gtceu:creosote', '#tfc:lamps', 1000)
	event.lampFuel('gtceu:oil', '#tfc:lamps', 1000)
	event.lampFuel('gtceu:oil_light', '#tfc:lamps', 1000)
	event.lampFuel('gtceu:oil_medium', '#tfc:lamps', 1000)
	event.lampFuel('gtceu:oil_heavy', '#tfc:lamps', 1000)
	event.lampFuel("gtceu:glowstone", "#tfc:lamps", -1)
	event.lampFuel('gtceu:seed_oil', '#tfc:lamps', 7000)
	event.lampFuel('gtceu:fish_oil', '#tfc:lamps', 7000)
	
    global.ORGANIC_OILS.forEach(oil => {
		if (oil.generate) {
        	if (oil.highQuality) {
				event.lampFuel(oil.id, '#tfc:lamps', 9000)
			} else (
				event.lampFuel(oil.id, '#tfc:lamps', 7000)
			)
		}
	});
}


const registerTFCFertilizers = (event) => {

	event.fertilizer('gtceu:fertilizer', 0.15, 0.15, 0.15);

	event.fertilizer('gtceu:tiny_ender_pearl_dust', 0.055, null, 0.055);
	event.fertilizer('gtceu:small_ender_pearl_dust', 0.125, null, 0.125);
	event.fertilizer('ae2:ender_dust', 0.5, null, 0.5);

	event.fertilizer('gtceu:tiny_bone_dust', null, 0.01, null);
	event.fertilizer('gtceu:small_bone_dust', null, 0.025, null);

	
	/**
	 * GT material dusts as fertilizers. Automatically handles dividing for small and tiny dusts.
	 * 
	 * @param {String} name Material name.
	 * @param {Number} n Nitrogen value. 0-1
	 * @param {Number} p Phosphorus value. 0-1
	 * @param {Number} k Potassium value. 0-1
	 */
	const fertilizerDusts = [
		{ name: 'potassium', k: 0.5 },
		{ name: 'phosphorus', p: 0.5 },
		{ name: 'apatite', p: 0.15 },
		{ name: 'tricalcium_phosphate', p: 0.15 },
		{ name: 'phosphate', p: 0.2 },
		{ name: 'saltpeter', n: 0.2, k: 0.6 },
		{ name: 'rock_salt', k: 0.8 },
		{ name: 'potassium_sulfate', k: 0.3 },
		{ name: 'ammonium_chloride', n: 0.3 },
		{ name: 'ash', p: 0.1, k: 0.3 },
		{ name: 'dark_ash', p: 0.1, k: 0.3 },
		{ name: 'ammonium_nitrate', n: 0.55 },
		{ name: 'stillage', n: 0.25, p: 0.35 }
	];

	function scaleNutrient(val, mult) {
		return val != null ? Math.round((val * mult) * 1000) / 1000 : null;
	};

	fertilizerDusts.forEach(f => {
		event.fertilizer(`#forge:dusts/${f.name}`, f.n || null, f.p || null, f.k || null);
		event.fertilizer(`#forge:small_dusts/${f.name}`, scaleNutrient(f.n, 0.25), scaleNutrient(f.p, 0.25), scaleNutrient(f.k, 0.25));
		event.fertilizer(`#forge:tiny_dusts/${f.name}`, scaleNutrient(f.n, 1 / 9), scaleNutrient(f.p, 1 / 9), scaleNutrient(f.k, 1 / 9));
	});
}


const registerTFCKnappingTypes = (event) => {
	event.knappingType('minecraft:flint', 2, 1, 'tfc:item.knapping.stone', false, false, true, 'minecraft:flint', 'tfg:flint')
	event.knappingType('tfc:straw', 4, 4, 'tfc:item.knapping.leather', true, false, false, 'tfc:straw', 'tfg:straw')
}
