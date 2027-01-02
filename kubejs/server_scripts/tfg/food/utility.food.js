// priority: 1
"use strict";

//#region Machine Helper

const $ISPRecipeLogic = Java.loadClass("su.terrafirmagreg.core.common.tfgt.machine.trait.ISPOutputRecipeLogic")
const $SizedIngredient = Java.loadClass("com.gregtechceu.gtceu.api.recipe.ingredient.SizedIngredient")
const Sized = (ing, amount) => $SizedIngredient.create(ing, amount)

/**
* @typedef {Object} FoodRecipeData
* @property {number?} circuit Circuit value.
* @property {Internal.GTRecipeComponents$FluidIngredientJS_[]?} fluidInputs Fluid inputs - format: `["mod:fluid amount"]`.
* @property {Internal.FluidStackJS[]?} fluidOutputs Fluid outputs - format: `["mod:fluid amount"]`.
* @property {(string | [string, Internal.Ingredient])[]?} itemInputs Item inputs - can be either a string or a tuple where the ingredient is used for the ISP recipe.
* @property {string[]?} itemOutputs Ingredient outputs - first output is replaced with ISP output if defined
* @property {Internal.ItemStackProviderJS?} itemOutputProvider ItemStackProvider which provides the recipe output.
* @property {boolean?} daytime Daytime condition.
* @property {boolean?} perTick Whether the recipe uses per tick logic.
* @property {(string | [string, Internal.GTRecipeSchema$GTRecipeJS.dimension])?} dimension Dimension condition.
* @property {Internal.GTRecipeSchema$GTRecipeJS.cleanroom?} cleanroom CleanroomType
* @property {string[]?} notConsumable Not consumable ingredients.
*
* **NOTE:** TFC Ingredients do not support item counts higher than 1. Do `Sized(TFCIngredient('item:item'), count)` instead of `TFCIngredient('[count]x item:item')`
*/

/**
 * @param event
 * @param {"food_oven"|"food_processor"} type Type of the food machine.
 * @param {string} id Recipe ID.
 * @param {number} duration Recipe duration.
 * @param {number} EUt Energy usage per tick.
 * @param {string} text Additional text for the recipe.
 * @param {FoodRecipeData} data Recipe data.
 */
global.registerFoodRecipe = (event, type, id, duration, EUt, text, data) => {
	if (data.itemInputs === undefined) data.itemInputs = []
	if (data.itemOutputs === undefined) data.itemOutputs = []
	if (data.fluidInputs === undefined) data.fluidInputs = []
	if (data.fluidOutputs === undefined) data.fluidOutputs = []
	if (data.notConsumable === undefined) data.notConsumable = []
	let gregInputs = [], inputs = []
	let outputFirstIndex = (data.itemOutputProvider === undefined) ? 0 : 1
	data.itemInputs.forEach(item => {
		if (typeof item === "string") {
			gregInputs.push(item)

			const match = item.match(/^(\d+)\s*x\s*/i);
			let count = 1
			if (match) {
				count = parseInt(match[1]);
				item = item.slice(match[0].length);
			}
			inputs.push($SizedIngredient.create(item, count))
		} else if (Array.isArray(item)) {
			gregInputs.push(item[0])
			inputs.push(item[1])
		} else {
			gregInputs.push(item)
			inputs.push($SizedIngredient.create(item, 1))
		}
	});

	$ISPRecipeLogic.RegisterRecipeData(`${type  }/${  id}`, inputs, (data.itemOutputProvider === undefined) ? null : data.itemOutputProvider.asCanonClass(), data.itemOutputs.slice(outputFirstIndex).map(i => Item.of(i)))

	let r = event.recipes.gtceu[type](id)
	.duration(duration)
	.EUt(EUt)

	if (data.circuit) r.circuit(data.circuit)
	if (data.daytime) r.daytime(data.daytime)
	if (data.perTick) r.perTick(data.perTick)
	if (data.dimension) r.dimension(data.dimension)
	if (data.cleanroom) r.cleanroom(data.cleanroom)
	if (data.notConsumable.length > 0) r.notConsumable(data.notConsumable)
	if (data.itemOutputs.length > 0) r.itemOutputs(data.itemOutputs)
	if (data.itemInputs.length > 0) r.itemInputs(data.itemInputs)
	if (data.fluidInputs.length > 0) r.inputFluids(data.fluidInputs);
	if (data.fluidOutputs.length > 0) r.outputFluids(data.fluidOutputs);
	if (text !== "") r.addDataString("action", text);

	return r;
};

/**
 * @param event
 * @param {string} id Recipe ID.
 * @param {number} duration Recipe duration.
 * @param {number} EUt Energy usage per tick.
 * @param {FoodRecipeData} data Recipe data.
 */
global.processorRecipe = (event, id, duration, EUt, data) => global.registerFoodRecipe(event, "food_processor", id, duration, EUt, "", data);

/**
 * @param event
 * @param {string} id Recipe ID.
 * @param {number} duration Recipe duration.
 * @param {number} EUt Energy usage per tick.
 * @param {FoodRecipeData} data Recipe data.
 * @param {string} text Additional text for the recipe.
 */
global.processorRecipeText = (event, id, duration, EUt, text, data) => global.registerFoodRecipe(event, "food_processor", id, duration, EUt, text, data);

/**
 * @param event
 * @param {string} id Recipe ID.
 * @param {string} input Recipe input.
 * @param {string} out Recipe output.
 * @param {Internal.FluidIngredient?} fluid Fluid ingredient.
 * @param {boolean?} isFirmaDynamic Whether the recipe uses `firmaLifeCopyDynamicFood`.
 */
global.cookingRecipe = (event, id, input, out, fluid, isFirmaDynamic) => {
	return global.registerFoodRecipe(event, "food_oven", id, 20 * 10, GTValues.VA[GTValues.LV], "", {
		itemInputs: [input],
		itemOutputs: [out],
		fluidInputs: (fluid === undefined || fluid === null) ? [] : [fluid],
		itemOutputProvider: ((isFirmaDynamic) ? TFC.isp.of(out).firmaLifeCopyDynamicFood() : TFC.isp.of(out).copyFood()).addTrait("firmalife:oven_baked")
	});
};

//#endregion
//#region Proxys

/**
 * Converts proxy arguments to a JS Array.
 */
function forwardVarargs(target, methodName, argsObj) {
	if (!argsObj || argsObj.length === 0 || argsObj[0] == null) {
		return;
	}
	if (argsObj.length === 1) {
		target[methodName](argsObj[0]);
	} else {
		target[methodName](Array.prototype.slice.call(argsObj));
	}
}

/**
 * Proxy for generating Copper Pot and Ceramic Pot recipes at the same time.
 * 
 * Example:
 * ```js
 * global.TFGPotRecipes(event, 'sugar_water')
 * 	.itemInputs('#tfc:sweetener')
 * 	.fluidInputs('#tfg:clean_water 2000')
 * 	.fluidOutputs('firmalife:sugar_water 2000')
 * 	.tool('firmalife:spoon')
 * 	.duration(200)
 * 	.temperature(300);
 * ```
 *
 * @param {*} event 
 * @param {String} id String for the recipe ID. Omit the namespace.
 */
global.TFGPotRecipes = function(event, id) {
	let a = event.recipes.tfg.ceramic_pot().id(`tfg:ceramic_pot/${global.linuxUnfucker(id)}`);
	let b = event.recipes.tfg.copper_pot().id(`tfg:copper_pot/${global.linuxUnfucker(id)}`);

	return {
		itemInputs: function() {
			forwardVarargs(a, 'itemInputs', arguments);
			forwardVarargs(b, 'itemInputs', arguments);
			return this;
		},
		itemOutputs: function() {
			forwardVarargs(a, 'itemOutputs', arguments);
			forwardVarargs(b, 'itemOutputs', arguments);
			return this;
		},
		fluidInputs: function() {
			forwardVarargs(a, 'fluidInputs', arguments);
			forwardVarargs(b, 'fluidInputs', arguments);
			return this;
		},
		fluidOutputs: function() {
			forwardVarargs(a, 'fluidOutputs', arguments);
			forwardVarargs(b, 'fluidOutputs', arguments);
			return this;
		},
		itemOutputProvider: function(v) {
			if (v != null) {
				a.itemOutputProvider(v);
				b.itemOutputProvider(v);
			}
			return this;
		},
		catalyst: function(v) {
			a.catalyst(v);
			b.catalyst(v);
			return this;
		},
		tool: function(v) {
			a.tool(v);
			b.tool(v);
			return this;
		},
		duration: function(v) {
			a.duration(v);
			b.duration(v);
			return this;
		},
		catalystChance: function(v) {
			a.catalystChance(v);
			b.catalystChance(v);
			return this;
		},
		temperature: function(v) {
			a.temperature(v);
			b.temperature(v);
			return this;
		}
	};
};

/**
 * Proxy for generating Mixing Bowl recipes with both a spoon and a mixer attachment at the same time.
 *
 * Example:
 * ```js
 * global.TFGMixingBowlRecipes(event, 'sugar_water', 4)
 * 	.itemInputs('#tfc:sweetener')
 * 	.fluidInputs('#tfg:clean_water 2000')
 * 	.fluidOutputs('firmalife:sugar_water 2000')
 * 	.temperature(300)
 * 	.duration(200);
 * ```
 *
 * @param {Internal.RecipesEventJS} event
 * @param {String} id String for the recipe ID. Omit the namespace.
 * @param {Number|null} circuit Circuit number for the mixer attachment, can be null, defaults to null.
 */
global.TFGMixingBowlRecipes = function(event, id, circuit) {
	let spoonRecipe = event.recipes.tfg.mixing_bowl()
		.id(`tfg:mixing_bowl/${global.linuxUnfucker(id)}/spoon`)
		.tool('firmalife:spoon');

	let mixerRecipe = event.recipes.tfg.mixing_bowl()
		.id(`tfg:mixing_bowl/${global.linuxUnfucker(id)}/mixer`)
		.attachment('mixer', x => {
			if (circuit != null) {
				x.circuit(circuit);
			}
		});

	return {
		itemInputs: function() {
			forwardVarargs(spoonRecipe, 'itemInputs', arguments);
			forwardVarargs(mixerRecipe, 'itemInputs', arguments);
			return this;
		},
		itemOutputs: function() {
			forwardVarargs(spoonRecipe, 'itemOutputs', arguments);
			forwardVarargs(mixerRecipe, 'itemOutputs', arguments);
			return this;
		},
		fluidInputs: function() {
			forwardVarargs(spoonRecipe, 'fluidInputs', arguments);
			forwardVarargs(mixerRecipe, 'fluidInputs', arguments);
			return this;
		},
		fluidOutputs: function() {
			forwardVarargs(spoonRecipe, 'fluidOutputs', arguments);
			forwardVarargs(mixerRecipe, 'fluidOutputs', arguments);
			return this;
		},
		itemOutputProvider: function(v) {
			if (v != null) {
				spoonRecipe.itemOutputProvider(v);
				mixerRecipe.itemOutputProvider(v);
			}
			return this;
		},
		duration: function(v) {
			spoonRecipe.duration(v);
			mixerRecipe.duration(v);
			return this;
		},
		catalystChance: function(v) {
			a.catalystChance(v);
			b.catalystChance(v);
			return this;
		},
		temperature: function(v) {
			spoonRecipe.temperature(v);
			mixerRecipe.temperature(v);
			return this;
		},
		catalyst: function(v) {
			spoonRecipe.catalyst(v);
			mixerRecipe.catalyst(v);
			return this;
		}
	};
};

//#endregion
//#region Jam Generator

/**
 * Function to generate jam food processor recipes.
 * @param {*} event 
 * @param {Item} fruitId The item ID of the fruit.
 * @param {string} fruitName The name of the fruit.
 * @param {Item} jar The item ID of the sealed jar.
 * @param {Item} unsealedJar The item ID of the unsealed jar.
 */
global.generateJamRecipes = function(event, fruitId, fruitName, jar, unsealedJar) {
	if (!fruitId || !fruitName || !jar || !unsealedJar) {
		throw new Error(`Missing parameters for generateJamProcessorAndCopperPotRecipes: fruitId=${fruitId}, fruitName=${fruitName}, jar=${jar}, unsealedJar=${unsealedJar}`);
	}

	global.processorRecipe(event, `jam/${fruitName}`, 100, 8, {
		circuit: 15,
		itemInputs: [fruitId, '#tfc:empty_jar_with_lid'],
		fluidInputs: ['firmalife:sugar_water 500'],
		itemOutputs: [jar],
		itemOutputProvider: TFC.isp.of(jar).resetFood()
	});

	global.processorRecipe(event, `jam/${fruitName}_unsealed`, 100, 8, {
		circuit: 16,
		itemInputs: [fruitId, 'tfc:empty_jar'],
		fluidInputs: ['firmalife:sugar_water 500'],
		itemOutputs: [unsealedJar],
		itemOutputProvider: TFC.isp.of(unsealedJar).resetFood()
	});

	global.TFGPotRecipes(event, `jam/${fruitName}/jar_with_lid`)
		.itemInputs(fruitId)
		.fluidInputs('firmalife:sugar_water 500')
		.itemOutputs(TFC.isp.of(jar).resetFood())
		.catalyst('#tfc:empty_jar_with_lid', 1)
		.duration(100)
		.temperature(200);

	global.TFGPotRecipes(event, `jam/${fruitName}/jar_and_lid`)
		.itemInputs(fruitId, ['tfc:jar_lid', 'firmalife:stainless_steel_jar_lid'])
		.fluidInputs('firmalife:sugar_water 500')
		.itemOutputs(TFC.isp.of(jar).resetFood())
		.catalyst('tfc:empty_jar', 1)
		.duration(100)
		.temperature(200);

	global.TFGPotRecipes(event, `jam/${fruitName}/unsealed_jar`)
		.itemInputs(fruitId)
		.fluidInputs('firmalife:sugar_water 500')
		.itemOutputs(TFC.isp.of(unsealedJar).resetFood())
		.catalyst('tfc:empty_jar', 1)
		.duration(100)
		.temperature(200);

	global.TFGPotRecipes(event, `jam/${fruitName}/sealing_jar`)
		.itemInputs(unsealedJar, ['tfc:jar_lid', 'firmalife:stainless_steel_jar_lid'])
		.fluidInputs('#tfg:clean_water 100')
		.itemOutputs(TFC.isp.of(jar).copyFood())
		.duration(100)
		.temperature(200);
};

/**
 * Function to generate jam unsealing recipes.
 * @param {*} event
 * @param {Item} jar The item ID of the sealed jar.
 * @param {Item} unsealedJar The item ID of the unsealed jar.
 * @param {string} fruitName The name of the fruit.
 */
global.generateJamUnsealingRecipe = function(event, jar, unsealedJar, fruitName) {
	if (!jar || !unsealedJar || !fruitName) {
		throw new Error(`Missing parameters for generateJamUnsealingRecipe: jar=${jar}, unsealedJar=${unsealedJar}, fruitName=${fruitName}`);
	}

	event.recipes.tfc.no_remainder_shapeless_crafting(
		event.recipes.tfc.advanced_shapeless_crafting(
			TFC.itemStackProvider.of(unsealedJar).copyOldestFood(),
			[TFC.ingredient.notRotten(jar)],
			jar
		).id(`tfg:crafting/unseal_${fruitName}_jar`)
	);
};

/**
 * Function to generate all jam related recipes for a given fruit.
 * @param {*} event
 * @param {Item} fruitId The item ID of the fruit.
 * @param {string} fruitName The name of the fruit.
 * @param {Item} jar The item ID of the sealed jar.
 * @param {Item} unsealedJar The item ID of the unsealed jar.
 * @param {ResourceTexture_} texture The texture to use for the pot fluid.
 */
global.generateAllJamRecipes = function(event, fruitId, fruitName, jar, unsealedJar, texture) {
	if (!fruitId || !fruitName || !jar || !unsealedJar || !texture) {
		throw new Error(`Missing parameters for generateAllJamRecipes: fruitId=${fruitId}, fruitName=${fruitName}, jar=${jar}, unsealedJar=${unsealedJar}, texture=${texture}`);
	}

	global.generateJamUnsealingRecipe(event, jar, unsealedJar, fruitName);
	global.generateJamRecipes(event, fruitId, fruitName, jar, unsealedJar);
};

//#endregion
//#region Boiling Generator

/**
 * Function to generate boiling recipes for a food item using a fluid.
 * Can create pot, vat, and food oven recipes depending on parameters.
 * @param {*} event
 * @param {Fluid} inputFluid The fluid ID of the input fluid.
 * @param {number} fluidQty The quantity of the input fluid.
 * @param {Item} inputItem The item ID of the food item to be boiled.
 * @param {Item} outputItem The item ID of the resulting boiled food item.
 * @param {Boolean|null} genPotRecipe Whether to generate pot recipes. Defaults to `true`.
 * @param {Boolean|null} genCopperPotRecipe Whether to also generate a copper pot recipe to match. Defaults to `true`.
 * @param {Boolean|null} genOvenRecipe Whether to also generate a food oven recipe to match. Defaults to `true`. Defaults to `true`.
 * @param {Number|null|undefined} circuit Optional circuit value for the oven recipe.
 * @param {Boolean|null} copyDynamic Optional override for ISP results to use `.firmaLifeCopyDynamicFood()` instead of `.copyFood()`
 * @param {Number} temperature Sets the temperature for pot recipes. Defaults to 200.
 */
global.generateFluidBoilingFoodRecipes = function(event, inputFluid, fluidQty, inputItem, outputItem, genPotRecipe, genCopperPotRecipe, genOvenRecipe, circuit, copyDynamic, temperature) {
	genPotRecipe = genPotRecipe !== false;
	genCopperPotRecipe = genCopperPotRecipe !== false;
	genOvenRecipe = genOvenRecipe !== false;
	let recipeTemp = temperature ? temperature : 200;
	
	if (!inputFluid || !fluidQty || !inputItem || !outputItem) {
		throw new Error(`Missing parameters for generateFluidBoilingFoodRecipes: inputFluid=${inputFluid}, FluidQty=${fluidQty}, inputItem=${inputItem}, outputItem=${outputItem}`);
	}

	const unfuckedInput = global.linuxUnfucker(inputItem);
	const unfuckedOutput = global.linuxUnfucker(outputItem);
	let ispOut = (copyDynamic) ? TFC.isp.of(outputItem).firmaLifeCopyDynamicFood() : TFC.isp.of(outputItem).copyFood();
	
	if (genPotRecipe) {

		event.recipes.tfg.ceramic_pot()
			.itemInputs(inputItem)
			.fluidInputs(`${inputFluid} ${fluidQty}`)
			.itemOutputs(ispOut)
			.duration(100)
			.temperature(recipeTemp)
			.id(`tfg:ceramic_pot/${unfuckedInput}_boiled_into_${unfuckedOutput}`);
	}

	if (genCopperPotRecipe) {
		
		event.recipes.tfg.copper_pot()
			.itemInputs(inputItem)
			.fluidInputs(`${inputFluid} ${fluidQty}`)
			.itemOutputs(ispOut)
			.duration(100)
			.temperature(recipeTemp)
			.id(`tfg:copper_pot/${unfuckedInput}_boiled_into_${unfuckedOutput}`);
	}

	if (genOvenRecipe) {
		let ovenParameters = {
			itemInputs: [inputItem],
			fluidInputs: [`${inputFluid} ${fluidQty}`],
			itemOutputs: [outputItem],
			itemOutputProvider: ispOut
		};
		if (circuit !== null && circuit !== undefined) ovenParameters.circuit = circuit;
		let a = global.registerFoodRecipe(event, 'food_oven', `${unfuckedInput}_boiled_into_${unfuckedOutput}`, 100, 8, '', ovenParameters);
	}
};

/**
 * Function to generate boiling recipes for a food item using water.
 * Can create pot, vat, and food oven recipes depending on parameters.
 * @param {*} event 
 * @param {Item} inputItem The item ID of the food item to be boiled.
 * @param {Item} outputItem The item ID of the resulting boiled food item.
 * @param {Boolean|null} genPotRecipe Whether to also generate a vat recipe to match.
 * @param {Boolean|null} genCopperPotRecipe Whether to also generate a vat recipe to match.
 * @param {Boolean|null} genOvenRecipe Whether to also generate a food oven recipe to match.
 * @param {Number|null} circuit The circuit value for the food oven recipe.
 * @param {Boolean|null} copyDynamic Optional override for ISP results to use `.firmaLifeCopyDynamicFood()` instead of `.copyFood()`
 * @param {Number} temperature Sets the temperature for pot recipes. Defaults to 200.
 */
global.generateWaterBoilingFoodRecipes = function(event, inputItem, outputItem, genPotRecipe, genCopperPotRecipe, genOvenRecipe, circuit, copyDynamic, temperature) {
	if (!inputItem || !outputItem) {
		throw new Error(`Missing parameters for generateWaterBoilingFoodRecipes: inputItem=${inputItem}, outputItem=${outputItem}`);
	};
	global.generateFluidBoilingFoodRecipes(event, '#tfg:clean_water', 100, inputItem, outputItem, genPotRecipe, genCopperPotRecipe, genOvenRecipe, circuit, copyDynamic, temperature);
};

/**
 * Function to generate boiling recipes for a food item using oil.
 * Can create pot, vat, and food oven recipes depending on parameters.
 * @param {*} event 
 * @param {Item} inputItem The item ID of the food item to be boiled.
 * @param {Item} outputItem The item ID of the resulting boiled food item.
 * @param {Boolean|null} genPotRecipe Whether to also generate a pot recipe to match.
 * @param {Boolean|null} genCopperPotRecipe Whether to also generate a vat recipe to match.
 * @param {Boolean|null} genOvenRecipe Whether to also generate a food oven recipe to match.
 * @param {Number|null} circuit The circuit value for the food oven recipe.
 * @param {Boolean|null} copyDynamic Optional override for ISP results to use `.firmaLifeCopyDynamicFood()` instead of `.copyFood()`
 * @param {Number} temperature Sets the temperature for pot recipes. Defaults to 400.
 */
global.generateOilBoilingFoodRecipes = function(event, inputItem, outputItem, genPotRecipe, genCopperPotRecipe, genOvenRecipe, circuit, copyDynamic, temperature) {
	if (!inputItem || !outputItem) {
		throw new Error(`Missing parameters for generateOilBoilingFoodRecipes: inputItem=${inputItem}, outputItem=${outputItem}`);
	};
	let fryTemp = temperature ? temperature : 400;
	global.generateFluidBoilingFoodRecipes(event, '#firmalife:oils', 100, inputItem, outputItem, genPotRecipe, genCopperPotRecipe, genOvenRecipe, circuit, copyDynamic, fryTemp);
};

//#endregion
//#region Cooking Generator

/**
 * Function to generate cooking recipes for a food item.
 * Will create food oven, and TFC heating recipes.
 * @param {*} event
 * @param {Item} inputItem The item ID of the food item to be cooked.
 * @param {Item} outputItem The item ID of the resulting cooked food item.
 * @param {Boolean|null} genOvenRecipe Wether to generate a GT oven recipe. Default `true`.
 * @param {Boolean|null} genHeatingRecipe Wether to generate heating recipes. Grilling, fire pit, oven. Default `true`.
 * @param {Boolean|null} genFirmalifeOvenRecipe Wether to generate a firmalife oven recipe. Standalone oven recipe for things like pizzas. Default `false`.
 * @param {Number|null|undefined} circuit Optional circuit value for the oven recipe.
 * @param {Boolean|null} copyDynamic Optional override for ISP results to use `.firmaLifeCopyDynamicFood()` instead of `.copyFood()`
 */
global.generateFoodCookingRecipes = function(event, inputItem, outputItem, genOvenRecipe, genHeatingRecipe, genFirmalifeOvenRecipe, circuit, copyDynamic) {
	genOvenRecipe = genOvenRecipe !== false;
	genHeatingRecipe = genHeatingRecipe !== false;
	genFirmalifeOvenRecipe = genFirmalifeOvenRecipe === true;
	copyDynamic = copyDynamic === true;

	const unfuckedInput = global.linuxUnfucker(inputItem);
	const unfuckedOutput = global.linuxUnfucker(outputItem);

	let ispOut = (copyDynamic) ? TFC.isp.of(outputItem).firmaLifeCopyDynamicFood() : TFC.isp.of(outputItem).copyFood();

	if (!inputItem || !outputItem) {
		throw new Error(`Missing parameters for generateFoodCookingRecipes: inputItem=${inputItem}, outputItem=${outputItem}`);
	}

	if (genOvenRecipe) {
		let ovenParameters = {
			itemInputs: [inputItem],
			itemOutputs: [outputItem],
			itemOutputProvider: ispOut
		};
		if (circuit !== null && circuit !== undefined) ovenParameters.circuit = circuit;
		let a = global.registerFoodRecipe(event, 'food_oven', `${unfuckedInput}_to_${unfuckedOutput}`, 100, 8, '', ovenParameters);
	}

	if (genHeatingRecipe) {
		event.recipes.tfc.heating(TFC.ingredient.notRotten(inputItem), 200)
			.resultItem(ispOut).id(`tfg:heating/${unfuckedInput}_to_${unfuckedOutput}`);
	}

	if (genFirmalifeOvenRecipe) {
		event.recipes.firmalife.oven(
			TFC.ingredient.notRotten(inputItem),
			300,
			200,
			ispOut.addTrait("firmalife:oven_baked")
		).id(`tfg:firmalife_oven/${unfuckedInput}_to_${unfuckedOutput}`);
	}
};

//#endregion
//#region Alcohol Generator

/**
 * Generates a set of recipes for alcohol production, including processor and barrel recipes for base, aged, and vintage alcohols.
 * @param {*} event 
 * @param {Item|Item<tag>} ingredient Ingredient used for the base alcohol recipe.
 * @param {Fluid} baseId Fluid ID for the base alcohol. Required if `genBaseProcessorRecipe` or `genBaseBarrelRecipe` or `genAgedRecipe` is true.
 * @param {Fluid} agedId Fluid ID for the aged alcohol. Required if `genAgedRecipe` is true.
 * @param {Fluid} distilledId Fluid ID for the distilled alcohol. Required if `genDistilledRecipe` or `genVintageRecipe` is true.
 * @param {Fluid} vintageId Fluid ID for the vintage alcohol. Required if `genVintageRecipe` is true.
 * @param {Boolean} genBaseBarrelRecipe Whether to generate a base barrel recipe. Defaults to `false`.
 * @param {Boolean} genBaseProcessorRecipe Whether to generate a base processor recipe. Defaults to `true`.
 * @param {Boolean} genAgedRecipe Whether to generate an aged recipe. Defaults to `false`.
 * @param {Boolean} genVintageRecipe Whether to generate a distilled recipe. Defaults to `true`.
 * @param {Boolean} genVintageRecipe Whether to generate a vintage recipe. Defaults to `true`.
 */
global.generateAlcoholRecipes = function(event, ingredient, baseId, agedId, distilledId, vintageId, genBaseBarrelRecipe, genBaseProcessorRecipe, genAgedRecipe, genDistilledRecipe, genVintageRecipe) {
	genBaseBarrelRecipe = genBaseBarrelRecipe === true;
	genBaseProcessorRecipe = genBaseProcessorRecipe !== false;
	genAgedRecipe = genAgedRecipe === true;
	genDistilledRecipe = genDistilledRecipe !== false;
	genVintageRecipe = genVintageRecipe !== false;

	const unfuckedBaseId = global.linuxUnfucker(baseId);
	const unfuckedAgedId = global.linuxUnfucker(agedId);
	const unfuckedDistilledId = global.linuxUnfucker(distilledId);
	const unfuckedVintageId = global.linuxUnfucker(vintageId);

	if (genBaseProcessorRecipe) {
		global.processorRecipe(event, `processor_alcohol/${unfuckedBaseId}`, 2400, 1, {
			itemInputs: [ingredient],
			fluidInputs: ['#tfg:clean_water 500'],
			fluidOutputs: [Fluid.of(baseId, 500)],
			circuit: 11,
			notConsumable: ['#tfc:barrels']
		});
	}

	if (genBaseBarrelRecipe) {
		event.recipes.tfc.barrel_sealed(24000 * 3) // 3 days.
			.inputFluid(TFC.fluidStackIngredient('#tfg:clean_water', 500))
    		.inputItem(ingredient)
			.outputFluid(Fluid.of(baseId, 500))
			.id(`tfg:barrel_alcohol/${unfuckedBaseId}`)
	}

	if (genAgedRecipe) {
		event.recipes.tfc.barrel_sealed(24000 * 24) // 24 days.
			.inputFluid(Fluid.of(baseId, 100))
			.outputFluid(Fluid.of(agedId, 100))
			.id(`tfg:barrel_alcohol/${unfuckedAgedId}`)
	}

	if (genDistilledRecipe) {
		event.recipes.tfg.copper_pot()
			.fluidInputs(Fluid.of(baseId, 100))
			.attachment('condenser', x => x
				.fluidOutput(Fluid.of(distilledId, 40))
				.coolant(330, 5, '#tfg:condenser_coolants')
			)
			.itemOutputs('tfg:tiny_stillage_dust')
			.duration(200)
			.temperature(100)
			.id(`tfg:copper_pot/alcohol/${unfuckedDistilledId}`);

		event.recipes.gtceu.distillery(`tfg:alcohol/${unfuckedDistilledId}`)
			.inputFluids(Fluid.of(baseId, 100))
			.outputFluids(Fluid.of(distilledId, 40))
			.itemOutputs('tfg:tiny_stillage_dust')
			.duration(200)
			.EUt(GTValues.VHA[GTValues.LV]);
	}

	if (genVintageRecipe) {
		event.recipes.tfc.barrel_sealed(24000 * 24) // 24 days.
			.inputFluid(Fluid.of(distilledId, 100))
			.outputFluid(Fluid.of(vintageId, 100))
			.id(`tfg:barrel_alcohol/${unfuckedVintageId}`);

		event.recipes.gtceu.distillery(`tfg:alcohol/${unfuckedVintageId}`)
			.inputFluids(Fluid.of(distilledId, 100))
			.outputFluids(Fluid.of(vintageId, 100))
			.duration(12000)
			.EUt(GTValues.VHA[GTValues.LV]);
	}
};

// #endregion
// #region Preservation

/**
 * Generates processor and drying mat recipes for food drying.
 * @param {*} event 
 * @param {ItemStackIngredient} inputItem Input item to be dried.
 * @param {Item} outputItem Ouput dried item.
 * @param {Boolean} genProcessorRecipe Whether to generate a food processor recipe for drying. Defaults to `true`.
 * @param {Boolean} genDryingMatRecipe Whether to generate a drying mat recipe for drying. Defaults to `false`.
 */
global.generateDryingFoodRecipes = function(event, inputItem, outputItem, genProcessorRecipe, genDryingMatRecipe) {
	genProcessorRecipe = genProcessorRecipe !== false;
	genDryingMatRecipe = genDryingMatRecipe === true;

	const unfuckedInput = global.linuxUnfucker(inputItem);

	if (genProcessorRecipe) {
		global.processorRecipeText(event, `processor_drying/${unfuckedInput}`, 200, 16, "tfg.food_recipe.drying", {
			circuit: 6,
			itemInputs: [inputItem],
			itemOutputs: [outputItem],
			fluidInputs: [Fluid.of('gtceu:nitrogen', 100)],
			itemOutputProvider: TFC.isp.of(outputItem).copyOldestFood()
		})
	}

	if (genDryingMatRecipe) {
		event.recipes.firmalife.drying(
			outputItem,
			TFC.ingredient.notRotten(inputItem)
    	).id(`tfg:mat_drying/${unfuckedInput}`)
	}
};

/**
 * Generates processor and fire pit smoking recipes for food smoking.
 * @param {*} event 
 * @param {ItemStackIngredient} inputItem Item to be smoked. Will return with `firmalife:smoked` trait.
 * @param {Boolean} genProcessorRecipe Whether to generate a food processor recipe for smoking. Defaults to `true`.
 * @param {Boolean} genFireSmokingRecipe Whether to generate a fire smoking recipe for smoking. Defaults to `false`.
 */
global.generateSmokingFoodRecipes = function(event, inputItem, genProcessorRecipe, genFireSmokingRecipe) {
	genProcessorRecipe = genProcessorRecipe !== false;
	genFireSmokingRecipe = genFireSmokingRecipe === true;

	const unfuckedInput = global.linuxUnfucker(inputItem);

	if (genProcessorRecipe) {
		global.processorRecipeText(event, `processor_smoking${unfuckedInput}`, 200, 16, "tfg.food_recipe.smoking", {
			circuit: 6,
			itemInputs: [inputItem],
			itemOutputs: [inputItem],
			fluidInputs: [Fluid.of('gtceu:wood_gas', 5)],
			itemOutputProvider: TFC.isp.copyInput().addTrait("firmalife:smoked")
		});
	}

	if (genFireSmokingRecipe) {
		event.recipes.firmalife.smoking(
        	TFC.isp.copyInput().addTrait('kubejs:smoked'),
        	TFC.ingredient.notRotten(inputItem)
    	).id(`tfg:fire_smoking/${unfuckedInput}`);
	}
};

/**
 * Generates processor and barrel brining recipes for food brining.
 * @param {*} event 
 * @param {ItemStackIngredient} inputItem Item to be brined. Will return with `tfc:brined` trait.
 * @param {Boolean} genProcessorRecipe Whether to generate a food processor recipe for brining. Defaults to `true`.
 * @param {Boolean} genBarrelRecipe Whether to generate a barrel recipe for brining. Defaults to `false`.
 */
global.generateBriningFoodRecipes = function(event, inputItem, genProcessorRecipe, genBarrelRecipe) {
	genProcessorRecipe = genProcessorRecipe !== false;
	genBarrelRecipe = genBarrelRecipe === true;

	if (genProcessorRecipe) {
		global.processorRecipeText(event, `processor_brining/${global.linuxUnfucker(inputItem)}`, 200, 16, "tfg.food_recipe.brining", {
			circuit: 5,
			itemInputs: [inputItem],
			itemOutputs: [inputItem],
			fluidInputs: [Fluid.of('tfc:brine', 100)],
			itemOutputProvider: TFC.isp.copyInput().addTrait('tfc:brined')
		});
	};

	if (genBarrelRecipe) {
		event.recipes.tfc.barrel_sealed(4800) // 4:00min
        	.outputItem(TFC.isp.copyInput().addTrait('tfc:brined'))
        	.inputs(TFC.ingredient.notRotten(inputItem), TFC.fluidStackIngredient('tfc:brine', 125))
	}
};

// #endregion
// #region Mixing Generator

/**
 * Function to reformat an item array into the mixing bowl ingredient list format.
 * - Example input array: `['2x #tfg:martian_eggs', '2x betterend:cave_pumpkin_chunks', 'betterend:amber_root_product']`
 * - Returned formatted example array: `[TFC.ingredient.notRotten('#tfg:martian_eggs'), TFC.ingredient.notRotten('#tfg:martian_eggs'), TFC.ingredient.notRotten('betterend:cave_pumpkin_chunks'), TFC.ingredient.notRotten('betterend:cave_pumpkin_chunks'), TFC.ingredient.notRotten('betterend:amber_root_product')]`
 * @param {Internal.Ingredient[]} inputArray Input array of standard item keys.
 * @return {Internal.ItemStackProvider[]} New array of ISP formatted items.
 */
global.ingredientStackInputParser = function(inputArray) {
	let formattedInputs = [];

	// If inputArray is a string, wrap it in an array to prevent errors. If null, return empty.
	if (typeof inputArray === 'string') {
		inputArray = [inputArray];
	}
	if (!inputArray || !Array.isArray(inputArray)) {
		return [];
	}

	inputArray.forEach(input => {
		// Skip null or undefined entries in the list.
		if (!input) return;

		// Pass non-string ingredients through directly.
		if (typeof input !== 'string') {
			formattedInputs.push(TFC.ingredient.notRotten(input));
			return;
		}
		
		// Regex splits '4x item:name' into ['4x item:name', '4', 'item:name']
		let match = input.match(/^(\d+)x\s+(.+)$/);
		
		// Get count from match array if it wasnt null. Otherwise count = 1.
		let count = match ? parseInt(match[1]) : 1;
		// Get item from match array if it wasnt null.
		let item = match ? match[2] : input;

		// Loop through the count of each item and push to the new array with ingredient handler.
		for (let i = 0; i < count; i++) {
			formattedInputs.push(TFC.ingredient.notRotten(item));
		};
	});

	return formattedInputs;
};

/**
 * Function to reformat a fluid string into a TFC fluid ingredient item. (An item that can hold fluids like a flask).
 * - Example input array: `['#firmalife:oils 100', 'minecraft:water 1000']`
 * - Returned formatted example array: `[TFC.ingredient.fluid(TFC.fluidStackIngredient('#firmalife:oils', 100)), TFC.ingredient.fluid(TFC.fluidStackIngredient('minecraft:water', 1000))]`
 * @param {Internal.Fluid[]} inputArray Input array of standard fluid keys.
 * @return {Internal.FluidStackIngredient[]} New array of ISP formatted fluids.
 */
global.fluidIngredientInputParser = function(inputArray) {
	let formattedInputs = [];

	// If inputArray is a string, wrap it in an array to prevent errors. If null, return empty.
	if (typeof inputArray === 'string') {
		inputArray = [inputArray];
	}
	if (!inputArray || !Array.isArray(inputArray)) {
		return [];
	}

	inputArray.forEach(input => {
		// Skip null or undefined entries in the list.
		if (!input) return;
		
		// Regex splits 'fluid:name 400' into ['fluid:name 400', '400', 'fluid:name']
		let match = input.match(/^(.+)\s+(\d+)$/);

		let fluid = match ? match[1] : input;
		let count = match ? parseInt(match[2]) : 1000;

		// Create the TFC Fluid Ingredient
		formattedInputs.push(TFC.ingredient.fluid(TFC.fluidStackIngredient(fluid, count)));
	});

	return formattedInputs;
};

/**
 * Takes a fluid string and returns a FluidStackIngredient.
 * example: 'minecraft:water 1000' -> `TFC.fluidStackIngredient(minecraft:water, 1000)`
 * @param fluid
 * @returns {Internal.FluidStackIngredient|null}
 */
global.toFluidStackIngredient = function(fluid) {
	if (!fluid) return null;
	let parts = fluid.split(' ');
	return TFC.fluidStackIngredient(parts[0], parts.length > 1 ? parseInt(parts[1]) : 1000);
};

/**
 * Takes a fluid string and returns a FluidStack.
 * example: 'minecraft:water 1000' -> `Fluid.of(minecraft:water, 1000)`
 * @param fluid
 * @returns {Internal.FluidStackJS}
 */
global.toFluidStack = function(fluid) {
	if (!fluid) return null;
	let parts = fluid.split(' ');
	return Fluid.of(parts[0], parts.length > 1 ? parseInt(parts[1]) : 1000);
};

/**
 * Function for generating mixing bowl, advanced shapeless, and food processor recipes at once.
 * @param {*} event 
 * @param {Internal.Ingredient[]|null} inputItems Array of ingredients < 6. Ex. `['2x #tfg:martian_eggs', '2x betterend:cave_pumpkin_chunks', 'betterend:amber_root_product']`.
 * @param {Internal.Fluid|null} inputFluids Array of input fluid strings. Ex. `'minecraft:water 1000'`.
 * @param {Internal.Fluid|null} outputFluid Output fluid string. Ex. `'minecraft:water 1000'`.
 * @param {Internal.Item|null} outputItems Output item with count < 6. Ex. `'5x betterend:cave_pumpkin_pie_dough'`.
 * @param {Boolean|null} genShapelessRecipe Wether to generate an advanced shapeless recipe. Defaults to false. Will ignore fluid output since its not compatible.
 * @param {Boolean|null} genMixingBowlRecipe Wether to generate a tfg mixing bowl recipe. Defaults to true.
 * @param {Boolean|null} genProcessorRecipe Wether to generate a food processor recipe. Defaults to true.
 * @param {Number|null} circuit Optional field for setting a food processor circuit number.
 * @param {Internal.ItemStackProvider|null} outputProvider Optional override for a custom output provider. Defaults to `TFC.isp.of(outputItem[0]).copyOldestFood()`.
 * @param {String|null} idOverride Optional override to set a custom id. Defaults to outputItem, or outputFluid if outputItem isnt set.
 */
global.generateMixingFoodRecipes = function(event, inputItems, inputFluids, outputFluid, outputItems, genShapelessRecipe, genMixingBowlRecipe, genProcessorRecipe, circuit, outputProvider, idOverride) {
	genShapelessRecipe = genShapelessRecipe === true;
	genProcessorRecipe = genProcessorRecipe !== false;
	genMixingBowlRecipe = genMixingBowlRecipe !== false;

	// Normalize items to TFC ingredients.
	if (typeof inputItems === 'string') inputItems = [inputItems];
	if (typeof outputItems === 'string') outputItems = [outputItems];
	const formattedInputItems = inputItems ? global.ingredientStackInputParser(inputItems) : [];
	// Normalize fluids to TFC ingredients.
	const fluidArray = (typeof inputFluids === 'string') ? [inputFluids] : inputFluids;
	const formattedFluidItems = fluidArray ? global.fluidIngredientInputParser(fluidArray) : [];
	
	// Format outputs just for error handling.
	const formattedOutputItems = outputItems && global.ingredientStackInputParser(outputItems);

	let id;
	if (idOverride) {
		id = global.linuxUnfucker(idOverride);
	} else {
		id = outputItems ? global.linuxUnfucker(outputItems) : global.linuxUnfucker(outputFluid);
	};

	if (genShapelessRecipe) {
		let outputItemData;
		
		if (outputItems) {
			if (outputProvider) {
				outputItemData = outputProvider
			} else {
				outputItemData = TFC.isp.of(outputItems[0]).copyOldestFood()
			}
		} else {
			throw new Error(`No output item for generateMixingFoodRecipes recipe ID: 'tfg:shapeless/${id}'`);
		};

		let ingredientsData = [];
		if (formattedInputItems.length > 0) Array.prototype.push.apply(ingredientsData, formattedInputItems);
		if (formattedFluidItems.length > 0) Array.prototype.push.apply(ingredientsData, formattedFluidItems);

		if (ingredientsData.length > 9) throw new Error(`Too many inputs for generateMixingFoodRecipes recipe ID: 'tfg:shapeless/${id}'`);

		event.recipes.tfc.advanced_shapeless_crafting(
			outputItemData,
			ingredientsData
		).id(`tfg:shapeless/${id}`);

	}

	if (genProcessorRecipe) {
		let processorData = {};

		if (circuit != null) processorData.circuit = circuit;
		if (inputItems) processorData.itemInputs = inputItems;
		if (inputFluids) processorData.fluidInputs = typeof inputFluids === 'string' ? [inputFluids] : inputFluids;
		
		if (outputItems) {
			processorData.itemOutputs = outputItems;
			
			if (outputProvider) {
				processorData.itemOutputProvider = outputProvider
			} else {
				processorData.itemOutputProvider = TFC.isp.of(outputItems[0]).copyOldestFood();
			}
		}
		if (outputFluid) {
			processorData.fluidOutputs = typeof outputFluid === 'string' ? [outputFluid] : outputFluid;
		}

		global.processorRecipe(event, id, 200, GTValues.VA[GTValues.LV], processorData);
	}

	if (genMixingBowlRecipe) {
		let bowlInputItems = typeof inputItems === 'string' ? [inputItems] : (inputItems || []);
		let bowlOutputItems = typeof outputItems === 'string' ? [outputItems] : (outputItems || []);
		let bowlInputFluids = typeof inputFluids === 'string' ? [inputFluids] : (inputFluids || []);
		let bowlOutputFluids = typeof outputFluid === 'string' ? [outputFluid] : (outputFluid || []);

		for (const spoon of [true, false]) {
			let spoonSuffix = spoon ? 'spoon' : 'mixer';

			let recipe = event.recipes.tfg.mixing_bowl().duration(200);
			let outputItemsData;

			if (bowlInputItems.length > 3) throw new Error(`Too many input items for generateMixingFoodRecipes recipe ID: 'tfg:mixing_bowl/${id}/${spoonSuffix}'`);
			if (bowlOutputItems.length > 3) throw new Error(`Too many output items for generateMixingFoodRecipes recipe ID: 'tfg:mixing_bowl/${id}/${spoonSuffix}'`);
			if (bowlInputFluids.length > 2) throw new Error(`Too many input fluids for generateMixingFoodRecipes recipe ID: 'tfg:mixing_bowl/${id}/${spoonSuffix}'`);
			if (bowlOutputFluids.length > 2) throw new Error(`Too many output fluids for generateMixingFoodRecipes recipe ID: 'tfg:mixing_bowl/${id}/${spoonSuffix}'`);

			if (bowlInputItems.length > 0) recipe.itemInputs(bowlInputItems);
			if (bowlInputFluids.length > 0) recipe.fluidInputs(bowlInputFluids);
			if (bowlOutputFluids.length > 0) recipe.fluidOutputs(bowlOutputFluids);
			if (bowlOutputItems.length > 0) {
				if (outputProvider) {
					outputItemsData = outputProvider;
				} else {
					outputItemsData = TFC.isp.of(bowlOutputItems[0]).copyOldestFood();
				}
				recipe.itemOutputs(outputItemsData);
			} 

			let circuitNum = circuit ? circuit : 0;
			if (spoon) {
				recipe.tool('firmalife:spoon');
			} else {
				recipe.attachment('mixer', x => {
					if (circuit !== null && circuit !== undefined) {
						x.circuit(circuit);
					}
				});
			}

			recipe.id(`tfg:mixing_bowl/${id}/${spoonSuffix}`);
		};
	}
};

//#endregion
//#region Meal Generator

/**
 * Function for generating pot, and food processor recipes for new meal items.
 * Requires an input item and input fluid.
 * @param {*} event 
 * @param {Internal.Ingredient[]} inputItems Array of ingredients < 6. Ex. `['2x #tfg:martian_eggs', '2x betterend:cave_pumpkin_chunks', 'betterend:amber_root_product']`.
 * @param {Internal.Ingredient[]} catalyst Ex. '#tfc:bowls'. Can be null.
 * @param {Internal.Fluid|Internal.Fluid[]} inputFluids Input fluid string. Ex. `'minecraft:water 1000'`. Can be array if pot recipe isnt used.
 * @param {Internal.Fluid|Internal.Fluid[]|null} outputFluids Output fluid string. Ex. `'minecraft:water 1000'`. Can be array if pot recipe isnt used.
 * @param {Internal.Item|null} outputItems Output item with count < 6. Ex. `'5x betterend:cave_pumpkin_pie_dough'`.
 * @param {Boolean|null} genPotRecipe Wether to generate a pot recipe. Defaults to true.
 * @param {Boolean|null} genProcessorRecipe Wether to generate a food processor recipe. Defaults to true.
 * @param {Internal.ItemStackProvider|null} outputProvider Optional override for a custom output provider. Defaults to `TFC.isp.of(outputItem).copyOldestFood()`.
 * @param {Number|null} circuit Optional field for setting a food processor circuit number.
 * @param {Number|null} duration Optional field for setting recipe duration. Defaults to `10sec`.
 * @param {Number|null} temp Optional field for setting pot recipe required temp. Defaults to `200C`.
 * @param {Number|null} tier Optional field for setting processor tier voltage. `GTValues.VA[GTValues.LV]`.
 * @param {String|null} idOverride Optional override to set a custom id. Defaults to outputItem, or outputFluid if outputItem isnt set.
 */
global.generateMealFoodRecipes = function(event, inputItems, catalyst, inputFluids, outputFluids, outputItems, genPotRecipe, genProcessorRecipe, outputProvider, circuit, duration, temp, tier, idOverride) {
	genPotRecipe = genPotRecipe !== false;
	genProcessorRecipe = genProcessorRecipe !== false;
	let recipeDuration = duration ? duration : 200;
	let recipeTemp = null;
	if (temp === undefined) {
		recipeTemp = 200;
	}
	if (temp > 0) {
		recipeTemp = temp;
	}

	if (typeof inputItems === 'string') inputItems = [inputItems];

	let id;
	if (idOverride) {
		id = global.linuxUnfucker(idOverride);
	} else {
		id = outputItems ? global.linuxUnfucker(outputItems) : global.linuxUnfucker(outputFluids);
	};

		if (genProcessorRecipe) {
		let processorData = {};
		let processorTier = tier ? tier : GTValues.VA[GTValues.LV];

		if (circuit != null) processorData.circuit = circuit;
		
		let combinedInputs = inputItems ? (Array.isArray(inputItems) ? inputItems.slice() : [inputItems]) : [];
		if (catalyst) {
			combinedInputs = combinedInputs.concat(catalyst);
		}
		if (combinedInputs.length > 0) processorData.itemInputs = combinedInputs;

		if (inputFluids) processorData.fluidInputs = typeof inputFluids === 'string' ? [inputFluids] : inputFluids;
		
		if (outputItems) {
			processorData.itemOutputs = [outputItems];
			if (outputProvider) {
				processorData.itemOutputProvider = outputProvider
			} else {
			processorData.itemOutputProvider = TFC.isp.of(outputItems).copyOldestFood();
			}
		}
		if (outputFluids) {
			processorData.fluidOutputs = typeof outputFluids === 'string' ? [outputFluids] : outputFluids;
		}

		global.processorRecipe(event, id, recipeDuration, processorTier, processorData);
	}

	if (genPotRecipe) {
		let potInputItems = typeof inputItems === 'string' ? [inputItems] : (inputItems || []);
		let potOutputItems = typeof outputItems === 'string' ? [outputItems] : (outputItems || []);
		let potInputFluids = typeof inputFluids === 'string' ? [inputFluids] : (inputFluids || []);
		let potOutputFluids = typeof outputFluids === 'string' ? [outputFluids] : (outputFluids || []);

		let recipe = global.TFGPotRecipes(event, id).duration(recipeDuration);
		let outputItemsData;

		if (potInputItems.length > 6) throw new Error(`Too many input items for generateMixingFoodRecipes recipe ID: 'tfg:mixing_bowl/${id}/${spoonSuffix}'`);
		if (potOutputItems.length > 2) throw new Error(`Too many output items for generateMixingFoodRecipes recipe ID: 'tfg:mixing_bowl/${id}/${spoonSuffix}'`);
		if (potInputFluids.length > 2) throw new Error(`Too many input fluids for generateMixingFoodRecipes recipe ID: 'tfg:mixing_bowl/${id}/${spoonSuffix}'`);
		if (potOutputFluids.length > 2) throw new Error(`Too many output fluids for generateMixingFoodRecipes recipe ID: 'tfg:mixing_bowl/${id}/${spoonSuffix}'`);

		if (potInputItems.length > 0) recipe.itemInputs(potInputItems);
		if (potInputFluids.length > 0) recipe.fluidInputs(potInputFluids);
		if (potOutputFluids.length > 0) recipe.fluidOutputs(potOutputFluids);
		if (recipeTemp) recipe.temperature(recipeTemp);
		if (catalyst) recipe.catalyst(catalyst);
		if (potOutputItems.length > 0) {
			if (outputProvider) {
				outputItemsData = outputProvider;
			} else {
				outputItemsData = TFC.isp.of(potOutputItems[0]).copyOldestFood();
			}
			recipe.itemOutputs(outputItemsData);
		}
		
	}
};

//#endregion
//#region Cutting Generator

/**
 * Function for generating shapeless, and food processor recipes for cutting food stuff like pumpkins.
 * @param {*} event
 * @param {Internal.Ingredient} inputItem Block input to cut. Ex. `'tfc:pumpkin'`
 * @param {Internal.Item} outputItem Item stack output. Ex. `'4x tfc:food/pumpkin_chunks'`
 * @param {Boolean|null} genShapelessKnifeRecipe Wether to generate shapeless knife recipe. Defaults to false.
 * @param {Boolean|null} genShapelessHammerRecipe Wether to generate shapeless hammer recipe. Defaults to false.
 * @param {Boolean|null} genShapelessMortarRecipe Wether to generate shapeless mortar and pestle recipe. Defaults to false.
 * @param {Boolean|null} genProcessorRecipe Wether to generate a processor recipe. Defaults to true.
 * @param {Boolean|null} genQuernRecipe Wether to generate a quern recipe. Defaults to false.
 * @param {Number|null} circuitOverride Circuit number override for the processor recipe. Defaults to 30.
 */
global.generateCuttingFoodRecipes = function(event, inputItem, outputItem, genShapelessKnifeRecipe, genShapelessHammerRecipe, genShapelessMortarRecipe, genProcessorRecipe, genQuernRecipe, circuitOverride) {
	genShapelessKnifeRecipe = genShapelessKnifeRecipe === true;
	genShapelessHammerRecipe = genShapelessHammerRecipe === true;
	genShapelessMortarRecipe = genShapelessMortarRecipe === true;
	genProcessorRecipe = genProcessorRecipe !== false;
	genQuernRecipe = genQuernRecipe === true;
	let circuit = circuitOverride ? circuitOverride : 30;
	let parsedInputItem;

	const unfuckedOutput = global.linuxUnfucker(outputItem);

	parsedInputItem = TFC.ingredient.notRotten(inputItem);

	if (genShapelessKnifeRecipe) {
		event.recipes.tfc.advanced_shapeless_crafting(
			TFC.itemStackProvider.of(outputItem).copyFood(),
			[parsedInputItem, '#tfc:knives'], inputItem)
			.id(`tfg:crafting/${unfuckedOutput}_knife`);
	}

	if (genShapelessHammerRecipe) {
		event.recipes.tfc.advanced_shapeless_crafting(
			TFC.itemStackProvider.of(outputItem).copyFood(),
			[parsedInputItem, '#forge:tools/hammers'], inputItem)
			.id(`tfg:crafting/${unfuckedOutput}_hammer`);
	}

	if (genShapelessMortarRecipe) {
		event.recipes.tfc.advanced_shaped_crafting(
			TFC.itemStackProvider.of(outputItem).copyFood(), 
			['A', 'B'], {
				A: parsedInputItem,
				B: '#forge:tools/mortars'
			}, 0, 0).id(`tfg:crafting/${unfuckedOutput}_mortar`);
	}

	if (genQuernRecipe) {
		event.recipes.tfc.quern(TFC.itemStackProvider.of(outputItem).copyFood(), parsedInputItem)
		.id(`tfg:quern/${unfuckedOutput}`);
	}

	if (genProcessorRecipe) {
		global.processorRecipe(event, unfuckedOutput, 100, 8, {
			circuit: circuit,
			itemInputs: [inputItem],
			itemOutputs: [outputItem],
			itemOutputProvider: TFC.itemStackProvider.of(outputItem).copyFood()
		});
	}
};

/**
 * Creates washing recipes for barrels and chemical baths.
 * @param {*} event
 * @param {Internal.ItemStackKJS} inputItem Input item. Ex. 'tfg:food/juice'
 * @param {Internal.ItemStackKJS} outputItem Output item. Ex. 'tfc:empty_jar'
 * @param {Internal.Fluid|null} inputFluid Input fluid string. Ex. 'minecraft:water 1000'. Defaults to '#tfg:clean_water 100'
 * @param {Internal.Fluid|null} outputFluid Output fluid string. Ex. 'minecraft:water 1000'. Defaults to null.
 * @param {boolean|null} genBarrel Wether to generate barrel recipe. Defaults to true.
 * @param {boolean|null} genChemBath Wether to generate chemical bath recipe. Defaults to true.
 */
global.washingHelper = function(event, inputItem, outputItem, inputFluid, outputFluid, genBarrel, genChemBath) {
	genBarrel = genBarrel !== false;
	genChemBath = genChemBath !== false;
	let parsedInputFluid = inputFluid ? inputFluid : '#tfg:clean_water 100';

	if (genBarrel) {
		let b = event.recipes.tfc.barrel_instant()
			.inputItem(inputItem)
			.outputItem(outputItem)
			.inputFluid(global.toFluidStackIngredient(parsedInputFluid))
			.sound('minecraft:entity.generic.splash')
			.id(`tfg:barrel/${global.linuxUnfucker(inputItem)}_washing_with_${global.linuxUnfucker(parsedInputFluid)}`);

		if (outputFluid) {
			b.outputFluid(global.toFluidStack(outputFluid));
		}
	}

	if (genChemBath) {
		let c = event.recipes.gtceu.chemical_bath(`tfg:${global.linuxUnfucker(inputItem)}_washing_with_${global.linuxUnfucker(parsedInputFluid)}`)
			.itemInputs(inputItem)
			.itemOutputs(outputItem)
			.inputFluids(parsedInputFluid)
			.duration(20*1)
			.EUt(GTValues.VA[GTValues.ULV]);

		if (outputFluid) {
			c.outputFluid(global.toFluidStack(outputFluid));
		}
	}
};
//#endregion