// priority: 0
"use strict";

/**
 * @typedef {Object} TFGMicrobe
 * @property {string} id
 * @property {Internal.Material} material
 * @property {(count?: number) => Internal.ItemStack} culture  Culture item of the species
 * @property {string} category
 * @property {string} temperature
 * @property {string} ph
 * @property {string} oxygen
 * @property {string} cellSize
 * @property {string} growthForm
 * @property {string} motility
 * @property {string[]} resistances
 */

/**
 * @typedef {Object} TFGMicrobeEnvironment  Missing axes use TFG_MICROBE_DEFAULT_ENVIRONMENT
 * @property {string} [temperature]  cold, ambient, warm, hot
 * @property {string} [ph]           acidic, neutral, alkaline
 * @property {string} [oxygen]       aerobic, facultative, microaerobic, anaerobic
 */

/**
 * Every registered microbe species. Read from the MicrobeProperty of each material.
 * @returns {TFGMicrobe[]}
 */
function getTFGMicrobes() {
	const list = []
	MicrobeHelper.allMicrobes().forEach((material, property) => {
		const traits = property.getBaseTraits()
		const resistances = []
		traits.resistances().forEach(r => resistances.push(r.getSerializedName()))

		list.push({
			id: material.getName(),
			material: material,
			culture: count => MicrobeHelper.getCulture(material, count === undefined ? 1 : count),
			category: property.getCategory().getSerializedName(),
			temperature: traits.temperature().getSerializedName(),
			ph: traits.ph().getSerializedName(),
			oxygen: traits.oxygen().getSerializedName(),
			cellSize: traits.cellSize().getSerializedName(),
			growthForm: traits.growthForm().getSerializedName(),
			motility: traits.motility().getSerializedName(),
			resistances: resistances
		})
	})
	return list
}

//#region Environment

/**
 * Full environment of a recipe: the given axes, plus the default for every missing axis.
 * @param {TFGMicrobeEnvironment} [environment]
 * @returns {TFGMicrobeEnvironment}
 */
function resolveTFGMicrobeEnvironment(environment) {
	const result = {}
	Object.keys(TFG_MICROBE_DEFAULT_ENVIRONMENT).forEach(axis => {
		const given = environment ? environment[axis] : undefined
		result[axis] = given !== undefined ? given : TFG_MICROBE_DEFAULT_ENVIRONMENT[axis]
	})
	return result
}

/**
 * Environment entry of one axis, or undefined (with an error in the logs) if the name is unknown.
 * @param {string} axis
 * @param {string} name
 */
function getTFGMicrobeEnvironmentEntry(axis, name) {
	const entry = TFG_MICROBE_ENVIRONMENTS[axis][name]
	if (!entry) console.error(`[TFG Microbes] Unknown ${axis} environment: ${name}`)
	return entry
}

/**
 * Adds what an environment provides (inputs, conditions) to a recipe, on every axis.
 * @param {Internal.GTRecipeSchema$GTRecipeJS} recipe
 * @param {TFGMicrobeEnvironment} [environment]
 */
function applyTFGMicrobeEnvironment(recipe, environment) {
	const resolved = resolveTFGMicrobeEnvironment(environment)
	Object.keys(resolved).forEach(axis => {
		const entry = getTFGMicrobeEnvironmentEntry(axis, resolved[axis])
		if (entry && entry.apply) entry.apply(recipe)
	})
}

/**
 * Environment a species needs, from its base traits.
 * @param {TFGMicrobe} microbe
 * @returns {TFGMicrobeEnvironment}
 */
function getTFGMicrobeNativeEnvironment(microbe) {
	const result = {}
	Object.keys(TFG_MICROBE_NATIVE_ENVIRONMENT).forEach(axis => {
		result[axis] = TFG_MICROBE_NATIVE_ENVIRONMENT[axis][microbe[axis]]
	})
	return result
}

//#endregion

//#region Medium

/**
 * Adds what the microbe eats.
 * An override with `replace: true` replaces the category medium instead of adding to it.
 * @param {Internal.GTRecipeSchema$GTRecipeJS} recipe
 * @param {TFGMicrobe} microbe
 */
function applyTFGMicrobeMedium(recipe, microbe) {
	const override = TFG_MICROBE_MEDIUM_OVERRIDES[microbe.id]
	const replace = override !== undefined && typeof override !== 'function' && override.replace === true

	if (!replace) {
		const rule = TFG_MICROBE_MEDIUM[microbe.category]
		if (rule) rule(recipe)
	}
	if (override) (typeof override === 'function' ? override : override.apply)(recipe)
}

//#endregion

//#region Species recipes

/**
 * Generates one recipe per species that passes the filter, with the species' native environment.
 *
 * @param {TFGMicrobe[]} microbes
 * @param {Object} options
 * @param {string} options.id  id is tfg:microbes/<id>/<species>
 * @param {(m: TFGMicrobe) => boolean} options.filter  Which species get a recipe
 * @param {(m: TFGMicrobe, id: string) => Internal.GTRecipeSchema$GTRecipeJS} options.build  recipe template
 * @param {boolean} [options.medium]  Also add the category medium
 * @param {Internal.GTRecipeCategory} [options.category]  EMI category, must belong to the recipe type of the machine used
 */
function generateTFGMicrobeRecipes(microbes, options) {
	microbes.filter(options.filter).forEach(m => {
		const recipe = options.build(m, `tfg:microbes/${options.id}/${m.id}`)
		applyTFGMicrobeEnvironment(recipe, getTFGMicrobeNativeEnvironment(m))
		if (options.medium) applyTFGMicrobeMedium(recipe, m)
		if (options.category) recipe.category(options.category)
	})
}

//#endregion

//#region Environment recipes

/**
 * Builds a MicrobeIngredient accepting every culture that tolerates the environment and meets the extra requirements.
 * Edited strains (NBT) count with their edited traits and are never shown in EMI.
 * @param {TFGMicrobeEnvironment} [environment]
 * @param {Object<string, string>} [requires]  Extra requirements, e.g. { resistance: 'copper' }
 * @param {string} [species]  Restrict to one species, e.g. 'streptomyces'
 * @returns {Internal.Ingredient}
 */
function tfgMicrobeIngredient(environment, requires, species) {
	let ingredient = species ? MicrobeIngredient.species(species) : MicrobeIngredient.any()

	const resolved = resolveTFGMicrobeEnvironment(environment)
	Object.keys(resolved).forEach(axis => {
		const entry = getTFGMicrobeEnvironmentEntry(axis, resolved[axis])
		if (entry) ingredient = ingredient.requiresAny(axis, entry.tolerated)
	})

	if (requires) {
		Object.keys(requires).forEach(trait => {
			ingredient = ingredient.requires(trait, requires[trait])
		})
	}
	return ingredient
}

/**
 * Adds a microbe input to a recipe, and everything the environment provides.
 * Only cultures tolerating that environment (and meeting the extra requirements) can run it.
 *
 * @param {Internal.GTRecipeSchema$GTRecipeJS} recipe
 * @param {Object} options
 * @param {TFGMicrobeEnvironment} [options.environment]  Missing axes use the defaults (ambient, neutral, aerobic)
 * @param {Object<string, string>} [options.requires]  Extra requirements, e.g. { resistance: 'copper' }
 * @param {string} [options.species]  Restrict to one species
 * @param {number} [options.chance]  Consume chance out of 10000, 10000 if omitted
 * @param {boolean} [options.notConsumable]  The culture is never consumed (producer recipes)
 * @returns {Internal.GTRecipeSchema$GTRecipeJS}
 */
function addTFGMicrobeInput(recipe, options) {
	const ingredient = tfgMicrobeIngredient(options.environment, options.requires, options.species)
	if (options.notConsumable)
		recipe.notConsumable(ingredient)
	else
		recipe.chancedInput(ingredient, options.chance !== undefined ? options.chance : 10000)
	applyTFGMicrobeEnvironment(recipe, options.environment)
	return recipe
}

//#endregion