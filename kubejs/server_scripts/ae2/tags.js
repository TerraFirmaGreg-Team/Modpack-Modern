// priority: 0
"use strict";

const registerAE2ItemTags = (event) => {

	event.add('c:hidden_from_recipe_viewers', 'ae2:creative_item_cell')
	event.add('c:hidden_from_recipe_viewers', 'ae2:creative_fluid_cell')
	event.add('c:hidden_from_recipe_viewers', "ae2:creative_energy_cell")
	event.add('c:hidden_from_recipe_viewers', "ae2:color_applicator")
	event.add('c:hidden_from_recipe_viewers', "ae2:matter_cannon")

	event.remove('forge:storage_blocks', 'ae2:quartz_block')
	event.remove('forge:storage_blocks/certus_quartz', 'ae2:quartz_block')

	event.removeAll('ae2:p2p_attunements/fe_p2p_tunnel')

	event.add('tfg:stone_dusts', 'ae2:sky_dust')
	event.add('tfg:stone_types/suevite', 'ae2:sky_stone_block')
	event.add('tfg:stone_types/suevite', 'ae2:sky_stone_stairs')
	event.add('tfg:stone_types/suevite', 'ae2:sky_stone_wall')

	event.add('tfg:reactant_fluix_ruby', 'gtceu:ruby_gem')
	event.add('tfg:reactant_fluix_ruby', 'gtceu:armalcolite_gem')

	event.add('tfg:reactant_fluix_ruby_exquisite', 'gtceu:exquisite_ruby_gem')
	event.add('tfg:reactant_fluix_ruby_exquisite', 'gtceu:exquisite_armalcolite_gem')

	event.add('tfg:reactant_fluix_quartz', 'minecraft:quartz')
	event.add('tfg:reactant_fluix_quartz', 'gtceu:quartzite_gem')

	event.add('tfg:reactant_fluix_quartz_exquisite', 'gtceu:exquisite_nether_quartz_gem')
	event.add('tfg:reactant_fluix_quartz_exquisite', 'gtceu:exquisite_quartzite_gem')

	event.add('tfc:usable_on_tool_rack', '#ae2:knife')
}

const registerAE2BlockTags = (event) => {

	registerAe2FacadeWhitelistTags(event)

}