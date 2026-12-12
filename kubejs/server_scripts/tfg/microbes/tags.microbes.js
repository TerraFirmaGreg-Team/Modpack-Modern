// priority: 0
"use strict";

/**
 * Adding the right tags to every microbes
 * #tfg:microbes, #tfg:microbes/<category>, #tfg:microbe_traits/<trait>, #tfg:microbe_traits/resistant_<resistance>
 * @param {Internal.TagEventJS} event
 */

function registerTFGMicrobeItemTags(event) {
	getTFGMicrobes().forEach(m => {
		const culture = m.culture(1)
		if (culture.isEmpty()) {
			console.warn(`[TFG Microbes] No culture item for ${m.id}`) // Should never happen
			return
		}
		const item = culture.getId()

		event.add('tfg:microbes', item)
		event.add(`tfg:microbes/${m.category}`, item)

		const traits = [m.temperature, m.ph, m.oxygen, m.cellSize, m.growthForm, m.motility]
		traits.forEach(trait => event.add(`tfg:microbe_traits/${trait}`, item))

		m.resistances.forEach(r => event.add(`tfg:microbe_traits/resistant_${r}`, item))
	})
}