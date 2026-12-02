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
 * @property {number} consumeChance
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
			resistances: resistances,
			consumeChance: traits.cellSize().consumeChance()
		})
	})
	return list
}

/**
 * Adds what the microbe needs to survive (its trait) to a recipe
 * @param {Internal.GTRecipeSchema$GTRecipeJS} recipe
 * @param {TFGMicrobe} microbe
 */

function applyTFGMicrobeEnvironment(recipe, microbe) {
	Object.keys(TFG_MICROBE_ENVIRONMENT).forEach(trait => {
		const rule = TFG_MICROBE_ENVIRONMENT[trait][microbe[trait]]
		if (rule) rule(recipe)
	})
}

/**
 * Adds what the microbe eats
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

/**
 * Generates one recipe variant per species that passes the filter
 *
 * @param {TFGMicrobe[]} microbes
 * @param {Object} options
 * @param {string} options.id  id is tfg:microbes/<id>/<species>
 * @param {(m: TFGMicrobe) => boolean} options.filter  Which species can run this recipe
 * @param {(m: TFGMicrobe, id: string) => Internal.GTRecipeSchema$GTRecipeJS} options.build  recipe template
 * @param {boolean} [options.medium]  Also add the category medium
 * @param {Internal.GTRecipeCategory} [options.category]  EMI category (to not spam the usual gt recipes) must belong to the recipe type of the machine used
 */

function generateTFGMicrobeRecipes(microbes, options) {
	microbes.filter(options.filter).forEach(m => {
		const recipe = options.build(m, `tfg:microbes/${options.id}/${m.id}`)
		applyTFGMicrobeEnvironment(recipe, m)
		if (options.medium) applyTFGMicrobeMedium(recipe, m)
		if (options.category) recipe.category(options.category)
	})
}
