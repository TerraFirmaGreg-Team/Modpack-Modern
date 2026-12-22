// priority: 0
"use strict";

StartupEvents.modifyCreativeTab('mcw_tfc_aio:bridgesitmegroup', event => {
    event.add('mcw_tfc_aio:bridges/iron_bridges/iron_bridge')
    event.add('mcw_tfc_aio:bridges/iron_bridges/iron_bridge_pier')
    event.add('mcw_tfc_aio:bridges/iron_bridges/iron_bridge_stair')
})

StartupEvents.modifyCreativeTab('mcw_tfc_aio:roofsitemgroup', event => {
    event.add('mcw_tfc_aio:roofs/base_roofs/base_attic_roof')
    event.add('mcw_tfc_aio:roofs/base_roofs/base_lower_roof')
    event.add('mcw_tfc_aio:roofs/base_roofs/base_roof')
    event.add('mcw_tfc_aio:roofs/base_roofs/base_steep_roof')
    event.add('tfg:roofs/base_roofs/base_top_roof')
    event.add('mcw_tfc_aio:roofs/base_roofs/base_upper_lower_roof')
    event.add('mcw_tfc_aio:roofs/base_roofs/base_upper_steep_roof')
})
