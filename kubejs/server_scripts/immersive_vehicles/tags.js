"use strict";

function registerImmersiveVehiclesItemTags(event) {
	event.add('c:hidden_from_recipe_viewers', 'mts:mts.y2kbutton')
	event.add('c:hidden_from_recipe_viewers', 'mts:mts.creative_lockpick')

	event.add('tfc:usable_on_tool_rack', 'mts:automotives.ratchet')
	event.add('tfc:usable_on_tool_rack', 'mts:mts.partscanner')
	event.add('tfc:usable_on_tool_rack', 'mts:mts.key')
	event.add('tfc:usable_on_tool_rack', 'mts:mts.paintgun')

	// Taken from the old optional IV compat
	event.add('mts:bell206', [
		'mts:mtsofficialpack.bell206_red',
		'mts:mtsofficialpack.bell206_seagreen',
		'mts:mtsofficialpack.bell206_skyblue',
		'mts:mtsofficialpack.bell206_yellow',
		'mts:mtsofficialpack.bell206_black',
		'mts:mtsofficialpack.bell206_blackstripe',
		'mts:mtsofficialpack.bell206_blue',
		'mts:mtsofficialpack.bell206_brown',
		'mts:mtsofficialpack.bell206_gray',
		'mts:mtsofficialpack.bell206_green',
		'mts:mtsofficialpack.bell206_olive',
		'mts:mtsofficialpack.bell206_orange',
		'mts:mtsofficialpack.bell206_police']);

	event.add('mts:bell47g', [
		'mts:mtsofficialpack.bell47g',
		'mts:mtsofficialpack.bell47g_black',
		'mts:mtsofficialpack.bell47g_blue',
		'mts:mtsofficialpack.bell47g_olive'
	]);
	event.add('mts:comanche', [
		'mts:mtsofficialpack.comanche_blackred',
		'mts:mtsofficialpack.comanche_blackredstripe',
		'mts:mtsofficialpack.comanche_blue',
		'mts:mtsofficialpack.comanche_orangebrown',
		'mts:mtsofficialpack.comanche_red',
		'mts:mtsofficialpack.comanche_seagreen',
		'mts:mtsofficialpack.comanche_yellow'
	]);
	event.add('mts:e500', [
		'mts:mtsofficialpack.e500_blackred',
		'mts:mtsofficialpack.e500_blue',
		'mts:mtsofficialpack.e500_extravagant',
		'mts:mtsofficialpack.e500_green',
		'mts:mtsofficialpack.e500_red',
		'mts:mtsofficialpack.e500_silver',
		'mts:mtsofficialpack.e500_yellow'
	]);
	event.add('mts:firetruck', ['mts:mtsofficialpack.firetruck']);
	event.add('mts:fordmustang69', [
		'mts:mtsofficialpack.fordmustang69_silver',
		'mts:mtsofficialpack.fordmustang69_white',
		'mts:mtsofficialpack.fordmustang69_whitestripe',
		'mts:mtsofficialpack.fordmustang69_yellow',
		'mts:mtsofficialpack.fordmustang69_black',
		'mts:mtsofficialpack.fordmustang69_bluestripe',
		'mts:mtsofficialpack.fordmustang69_extravagant',
		'mts:mtsofficialpack.fordmustang69_lime',
		'mts:mtsofficialpack.fordmustang69_orange',
		'mts:mtsofficialpack.fordmustang69_police',
		'mts:mtsofficialpack.fordmustang69_red',
		'mts:mtsofficialpack.fordmustang69_redstripe',
		'mts:mtsofficialpack.fordmustang69_seagreen'
	]);
	event.add('mts:gmcbrig', [
		'mts:mtsofficialpack.gmcbrig_black',
		'mts:mtsofficialpack.gmcbrig_blackwhite',
		'mts:mtsofficialpack.gmcbrig_blue',
		'mts:mtsofficialpack.gmcbrig_brown',
		'mts:mtsofficialpack.gmcbrig_cream',
		'mts:mtsofficialpack.gmcbrig_gray',
		'mts:mtsofficialpack.gmcbrig_green',
		'mts:mtsofficialpack.gmcbrig_maroon',
		'mts:mtsofficialpack.gmcbrig_red',
		'mts:mtsofficialpack.gmcbrig_tan',
		'mts:mtsofficialpack.gmcbrig_white'
	])
	event.add('mts:merc230', [
		'mts:mtsofficialpack.merc230_white',
		'mts:mtsofficialpack.merc230_black',
		'mts:mtsofficialpack.merc230_blue',
		'mts:mtsofficialpack.merc230_brown',
		'mts:mtsofficialpack.merc230_gray',
		'mts:mtsofficialpack.merc230_maroon',
		'mts:mtsofficialpack.merc230_police',
		'mts:mtsofficialpack.merc230_police2',
		'mts:mtsofficialpack.merc230_red',
		'mts:mtsofficialpack.merc230_seagreen',
		'mts:mtsofficialpack.merc230_beige',
		'mts:mtsofficialpack.merc230_green',
		'mts:mtsofficialpack.merc230_olive',
		'mts:mtsofficialpack.merc230_salmon',
		'mts:mtsofficialpack.merc230_silver',
		'mts:mtsofficialpack.merc230_yellow'
	]);
	event.add('mts:pzl37los', [
		'mts:mtsofficialpack.pzl37los',
		'mts:mtsofficialpack.pzl37los_arctic',
		'mts:mtsofficialpack.pzl37los_brown',
		'mts:mtsofficialpack.pzl37los_green',
		'mts:mtsofficialpack.pzl37los_tan'
	]);
	event.add('mts:pzlp11', [
		'mts:mtsofficialpack.pzlp11',
		'mts:mtsofficialpack.pzlp11_brown',
		'mts:mtsofficialpack.pzlp11_green',
		'mts:mtsofficialpack.pzlp11_tan'
	]);
	event.add('mts:quad', [
		'mts:mtsofficialpack.quad_gray',
		'mts:mtsofficialpack.quad_green',
		'mts:mtsofficialpack.quad_olive',
		'mts:mtsofficialpack.quad_orange',
		'mts:mtsofficialpack.quad_red',
		'mts:mtsofficialpack.quad_tan',
		'mts:mtsofficialpack.quad_white',
		'mts:mtsofficialpack.quad_yellow'
	]);
	event.add('mts:scout', [
		'mts:mtsofficialpack.scout_tan',
		'mts:mtsofficialpack.scout_white',
		'mts:mtsofficialpack.scout_yellow',
		'mts:mtsofficialpack.scout_yellowwhite',
		'mts:mtsofficialpack.scout_black',
		'mts:mtsofficialpack.scout_blue',
		'mts:mtsofficialpack.scout_brown',
		'mts:mtsofficialpack.scout_gray',
		'mts:mtsofficialpack.scout_maroon',
		'mts:mtsofficialpack.scout_olive',
		'mts:mtsofficialpack.scout_orange',
		'mts:mtsofficialpack.scout_red',
		'mts:mtsofficialpack.scout_seagreen',
		'mts:mtsofficialpack.scout_american',
		'mts:mtsofficialpack.scout_purple'
	]);
	event.add('mts:skyhawk', [
		'mts:mtsofficialpack.skyhawk_green',
		'mts:mtsofficialpack.skyhawk_red',
		'mts:mtsofficialpack.skyhawk_red2',
		'mts:mtsofficialpack.skyhawk_blackorange',
		'mts:mtsofficialpack.skyhawk_blackred',
		'mts:mtsofficialpack.skyhawk_blackyellow',
		'mts:mtsofficialpack.skyhawk_blue',
		'mts:mtsofficialpack.skyhawk_bluered',
		'mts:mtsofficialpack.skyhawk_bluestripe',
		'mts:mtsofficialpack.skyhawk_brown',
		'mts:mtsofficialpack.skyhawk_butter',
		'mts:mtsofficialpack.skyhawk_coffee'
	]);
	event.add('mts:trimotor', [
		'mts:mtsofficialpack.trimotor_black',
		'mts:mtsofficialpack.trimotor_blue',
		'mts:mtsofficialpack.trimotor_red',
		'mts:mtsofficialpack.trimotor_white'
	]);
	event.add('mts:vulcanair', [
		'mts:mtsofficialpack.vulcanair_yellow',
		'mts:mtsofficialpack.vulcanair_blackred',
		'mts:mtsofficialpack.vulcanair_blackyellow',
		'mts:mtsofficialpack.vulcanair_blue',
		'mts:mtsofficialpack.vulcanair_gray',
		'mts:mtsofficialpack.vulcanair_green',
		'mts:mtsofficialpack.vulcanair_orange',
		'mts:mtsofficialpack.vulcanair_police',
		'mts:mtsofficialpack.vulcanair_redyellow',
		'mts:mtsofficialpack.vulcanair_white'
	]);
	event.add('mts:engine_big', [
		'mts:mtsofficialpack.engineallison250',
		'mts:mtsofficialpack.engineamci4',
		'mts:mtsofficialpack.enginebristolmercury',
		'mts:mtsofficialpack.enginedetroitdiesel',
		'mts:mtsofficialpack.enginefordfe428',
		'mts:mtsofficialpack.enginefranklin0335',
		'mts:mtsofficialpack.enginelycomingo360',
		'mts:mtsofficialpack.enginemercedesm102',
		'mts:mtsofficialpack.enginepw610f',
		'mts:mtsofficialpack.enginequad',
		'mts:belroftmotors.bee_i3_engine',
		'mts:belroftmotors.engine_barracuda',
		'mts:belroftmotors.engine_granite',
		'mts:belroftmotors.engine_highlander_v8',
		'mts:belroftmotors.engine_highlander_v8_snorkel',
		'mts:belroftmotors.engine_mahogany',
		'mts:belroftmotors.engine_tuna',
		'mts:belroftmotors.engine_turbo_hauler_v8',
		'mts:belroftmotors.enginepounderv8',
		'mts:belroftmotors.engine_comet_i4',
		'mts:belroftmotors.engine_flatliner_h8',
		'mts:belroftmotors.engine_nebula_i6',
		'mts:belroftmotors.engine_royal_v8',
		'mts:belroftmotors.engine_sunbeam_v8'
	]);
	event.add('mts:brigtrailers', [
		'mts:mtsofficialpack.brigbedtanker_grey',
		'mts:mtsofficialpack.brigbedtransport',
		'mts:mtsofficialpack.brigbedtransport_brown',
		'mts:mtsofficialpack.brigbedtransport_green',
		'mts:mtsofficialpack.brigbedtransport_tan',
		'mts:mtsofficialpack.brigbedbox',
		'mts:mtsofficialpack.brigbeddump',
		'mts:mtsofficialpack.brigbedflat',
		'mts:mtsofficialpack.brigbedlogs',
		'mts:mtsofficialpack.brigbedstake',
		'mts:mtsofficialpack.brigbedtanker_blackred',
		'mts:mtsofficialpack.brigbedtanker_blank',
		'mts:mtsofficialpack.brigbedtanker_blueorange',
		'mts:mtsofficialpack.brigbedtanker_greenred'
	]);
	event.add('mts:vehicle_attachments', [
		'mts:mtsofficialpack.crate',
		'mts:mtsofficialpack.crate_blue',
		'mts:mtsofficialpack.crate_green',
		'mts:mtsofficialpack.crate_red',
		'mts:mtsofficialpack.crate_white',
		'mts:mtsofficialpack.barrel',
		'mts:mtsofficialpack.barrel_black',
		'mts:mtsofficialpack.barrel_blank',
		'mts:mtsofficialpack.barrel_blue',
		'mts:mtsofficialpack.barrel_yellow',
		'mts:mtsofficialpack.scoutbedpickup',
		'mts:mtsofficialpack.scouthardtop',
		'mts:mtsofficialpack.scouthardtop_vinyl',
		'mts:mtsofficialpack.scoutpickuproof',
		'mts:mtsofficialpack.barrelbell47g',
		'mts:mtsofficialpack.bumpersticker_roostair',
		'mts:mtsofficialpack.camera_vulcanair',
		'mts:mtsofficialpack.cratebell47g',
		'mts:mtsofficialpack.auxiliary_tank',
		'mts:mtsofficialpack.hoist_bell206',
		'mts:mtsofficialpack.pontoon',
		'mts:mtsofficialpack.salesign',
		'mts:mtsofficialpack.skidhelicopter',
		'mts:mtsofficialpack.spotlight_bell206',
		'mts:mtsofficialpack.watercannon',
		'mts:mtsofficialpack.watercannon_proj',
		'mts:mtsofficialpack.grilleornament_cowskull',
		'mts:mtsofficialpack.grilleornament_horns',
		'mts:mtsofficialpack.grilleornament_moustache',
		'mts:mtsofficialpack.grilleornament_snail',
		'mts:mtsofficialpack.basicbomb_hardpoint',
		'mts:mtsofficialpack.bomblet_bombrack',
		'mts:mtsofficialpack.double_bombrack',
		'mts:mtsofficialpack.ammocrate_bomb_250',
		'mts:mtsofficialpack.ammocrate_rocket',
		'mts:mtsofficialpack.gunm1919',
		'mts:mtsofficialpack.gunobserver',
		'mts:mtsofficialpack.gunrocketpod',
		'mts:mtsofficialpack.heavy_bombrack',
		'mts:belroftmotors.boat_trailer',
		'mts:belroftmotors.boat_trailer_tow_hitch',
		'mts:belroftmotors.fifthwheel_brig',
		'mts:belroftmotors.keeper_bullbar',
		'mts:belroftmotors.keeperroofrack',
		'mts:belroftmotors.adventure_sidestep',
		'mts:belroftmotors.brotchen_extra_pedals',
		'mts:belroftmotors.federal_plate',
		'mts:belroftmotors.keeper_sidestep',
		'mts:belroftmotors.searchlight_boat',
		'mts:belroftmotors.union_plate',
		'mts:belroftmotors.trailer_cars',
		'mts:belroftmotors.trailer_trucks',
		'#mts:boilerbox_upgrades',
		'#mts:buzzard_upgrades'
	]);
	event.add('mts:boilerbox_upgrades', [
		'mts:automotives.upgrade_airhorn',
		'mts:automotives.upgrade_cab',
		'mts:automotives.upgrade_cakeloader',
		'mts:automotives.upgrade_cowcatcher',
		'mts:automotives.upgrade_fuel',
		'mts:automotives.upgrade_navalhorn',
		'mts:automotives.upgrade_nitro',
		'mts:automotives.upgrade_seat',
		'mts:automotives.upgrade_storage',
		'mts:automotives.upgrade_turbo'
	]);
	event.add('mts:buzzard_upgrades', [
		'mts:automotives.upgrade_cab',
		'mts:automotives.upgrade_fuel',
		'mts:automotives.upgrade_pontoons',
		'mts:automotives.upgrade_seat',
		'mts:automotives.upgrade_storage',
		'mts:automotives.upgrade_urlwings',
		'mts:automotives.upgrade_turbo'
	]);
	event.add('mts:pzl_bombracks', [
		'mts:mtsofficialpack.heavy_bombrack',
		'mts:mtsofficialpack.double_bombrack',
		'mts:mtsofficialpack.bomblet_bombrack'
	]);
	event.add('mts:wheels', [
		'mts:mtsofficialpack.wheelhuge',
		'mts:mtsofficialpack.wheellarge',
		'mts:mtsofficialpack.wheellarge_chain',
		'mts:mtsofficialpack.wheellarge_gold',
		'mts:mtsofficialpack.wheellarge_goth',
		'mts:mtsofficialpack.wheellarge_holering',
		'mts:mtsofficialpack.wheellarge_holes',
		'mts:mtsofficialpack.wheellarge_legacy',
		'mts:mtsofficialpack.wheellarge_police',
		'mts:mtsofficialpack.wheellarge_rusty',
		'mts:mtsofficialpack.wheellarge_spokes',
		'mts:mtsofficialpack.wheellarge_spokes2',
		'mts:mtsofficialpack.wheellarge_spokescopper',
		'mts:mtsofficialpack.wheellarge_whiterim',
		'mts:mtsofficialpack.wheellarge_whitewall',
		'mts:mtsofficialpack.wheelmedium',
		'mts:mtsofficialpack.wheelmedium_legacy',
		'mts:mtsofficialpack.wheelsmall',
		'mts:mtsofficialpack.wheelsmall_legacy',
		'mts:belroftmotors.concave_truck_wheel',
		'mts:belroftmotors.convex_truck_wheel'
	]);
	event.add('mts:helicopter_attachments', [
		'mts:mtsofficialpack.pontoon',
		'mts:mtsofficialpack.skidhelicopter'
	]);
	event.add('mts:propellers', [
		'mts:mtsofficialpack.propellerlarge2blade',
		'mts:mtsofficialpack.propellersmall2blade',
		'mts:mtsofficialpack.propellersmall3blade',
		'mts:mtsofficialpack.propellerrotor',
		'mts:mtsofficialpack.propellerrotor206'
	]);	
	event.add('automotives:dashornaments', [
		'mts:mtsofficialpack.mirrorornament',
		'mts:mtsofficialpack.mirrorornament_1911black',
		'mts:mtsofficialpack.mirrorornament_1911gold',
		'mts:mtsofficialpack.mirrorornament_1911gray',
		'mts:mtsofficialpack.mirrorornament_anvil',
		'mts:mtsofficialpack.mirrorornament_aviators',
		'mts:mtsofficialpack.mirrorornament_blockacacia',
		'mts:mtsofficialpack.mirrorornament_blockgold',
		'mts:mtsofficialpack.mirrorornament_blockgrass',
		'mts:mtsofficialpack.mirrorornament_blocktnt',
		'mts:mtsofficialpack.mirrorornament_butter',
		'mts:mtsofficialpack.mirrorornament_cactus',
		'mts:mtsofficialpack.mirrorornament_car',
		'mts:mtsofficialpack.mirrorornament_cat',
		'mts:mtsofficialpack.mirrorornament_clock',
		'mts:mtsofficialpack.mirrorornament_creeper',
		'mts:mtsofficialpack.mirrorornament_diamond',
		'mts:mtsofficialpack.mirrorornament_gapple',
		'mts:mtsofficialpack.mirrorornament_gmc',
		'mts:mtsofficialpack.mirrorornament_hc',
		'mts:mtsofficialpack.mirrorornament_heart',
		'mts:mtsofficialpack.mirrorornament_joystick',
		'mts:mtsofficialpack.mirrorornament_mogus',
		'mts:mtsofficialpack.mirrorornament_nstar',
		'mts:mtsofficialpack.mirrorornament_nuts',
		'mts:mtsofficialpack.mirrorornament_pine',
		'mts:mtsofficialpack.mirrorornament_piston',
		'mts:mtsofficialpack.mirrorornament_potato',
		'mts:mtsofficialpack.mirrorornament_rubix',
		'mts:mtsofficialpack.mirrorornament_saturn',
		'mts:mtsofficialpack.mirrorornament_skull',
		'mts:mtsofficialpack.mirrorornament_snail',
		'mts:mtsofficialpack.mirrorornament_steak',
		'mts:mtsofficialpack.mirrorornament_totem',
		'mts:mtsofficialpack.mirrorornament_wheel'
	]);
	event.add('mts:road_signs', [
		'mts:mtsofficialpack.sign_speedlimit',
		'mts:mtsofficialpack.sign_stop',
		'mts:mtsofficialpack.sign_turn_left',
		'mts:mtsofficialpack.sign_turn_right',
		'mts:mtsofficialpack.sign_wrongway',
		'mts:mtsofficialpack.sign_yield',
		'mts:mtsofficialpack.sign_bump',
		'mts:mtsofficialpack.sign_cow',
		'mts:mtsofficialpack.sign_crosswalk',
		'mts:mtsofficialpack.sign_deadend',
		'mts:mtsofficialpack.sign_donotenter',
		'mts:mtsofficialpack.sign_entryforbidden',
		'mts:mtsofficialpack.sign_highway',
		'mts:mtsofficialpack.sign_highwayend',
		'mts:mtsofficialpack.sign_left_direction',
		'mts:mtsofficialpack.sign_mts',
		'mts:mtsofficialpack.sign_noparking',
		'mts:mtsofficialpack.sign_oneway_left',
		'mts:mtsofficialpack.sign_oneway_right',
		'mts:mtsofficialpack.sign_priority',
		'mts:mtsofficialpack.sign_priorityend',
		'mts:mtsofficialpack.sign_restrictionsend',
		'mts:mtsofficialpack.sign_right_direction',
		'mts:mtsofficialpack.sign_route',
	]);
	event.add('mts:road_props', [
		'mts:mtsofficialpack.signalcontroller',
		'mts:mtsofficialpack.pole_crossingsignal',
		'mts:mtsofficialpack.pole_flashingsignal_red',
		'mts:mtsofficialpack.pole_flashingsignal_yellow',
		'mts:mtsofficialpack.pole_trafficsignal',
		'mts:mtsofficialpack.trafficcone',
		'mts:mtsofficialpack.pole_core',
		'mts:mtsofficialpack.pole_streetlight',
		'mts:mtsofficialpack.telephonebooth',
		'#mts:road_signs'
	]);
	event.add('mts:carseats', [
		'mts:mtsofficialpack.carseat_black',
		'mts:mtsofficialpack.carseat_brown',
		'mts:mtsofficialpack.carseat_grey', 
		'mts:mtsofficialpack.carseat_maroon',
		'mts:mtsofficialpack.carseat_red',
		'mts:mtsofficialpack.carseat_tan', 
		'mts:mtsofficialpack.carseat_white'
	]);
	event.add('mts:avseats', [
		'mts:mtsofficialpack.seatblack', 
		'mts:mtsofficialpack.seatblue',
		'mts:mtsofficialpack.seatbrown',
		'mts:mtsofficialpack.seatcyan',
		'mts:mtsofficialpack.seatgrey',
		'mts:mtsofficialpack.seatolive',
		'mts:mtsofficialpack.seatpink',
		'mts:mtsofficialpack.seatred',
		'mts:mtsofficialpack.seatwhite',
		'mts:mtsofficialpack.seatyellow'
	]);
	event.add('mts:vehicle_seats', ['#mts:carseats', '#mts:avseats'])
	event.add('mts:indicators', [
		'mts:mtsofficialpack.instrument_aircraft_adf', 
		'mts:mtsofficialpack.instrument_aircraft_airspeed', 
		'mts:mtsofficialpack.instrument_aircraft_altimeter', 
		'mts:mtsofficialpack.instrument_aircraft_attitude', 
		'mts:mtsofficialpack.instrument_aircraft_beacon_distance', 
		'mts:mtsofficialpack.instrument_aircraft_clock', 
		'mts:mtsofficialpack.instrument_aircraft_coordinate', 
		'mts:mtsofficialpack.instrument_aircraft_electric', 
		'mts:mtsofficialpack.instrument_aircraft_enginetemp', 
		'mts:mtsofficialpack.instrument_aircraft_flaps', 
		'mts:mtsofficialpack.instrument_aircraft_fuelflow', 
		'mts:mtsofficialpack.instrument_aircraft_fuelqty', 
		'mts:mtsofficialpack.instrument_aircraft_heading', 
		'mts:mtsofficialpack.instrument_aircraft_ils', 
		'mts:mtsofficialpack.instrument_aircraft_liftreserve', 
		'mts:mtsofficialpack.instrument_aircraft_oilpressure', 
		'mts:mtsofficialpack.instrument_aircraft_tachometer', 
		'mts:mtsofficialpack.instrument_aircraft_trim', 
		'mts:mtsofficialpack.instrument_aircraft_turncoord', 
		'mts:mtsofficialpack.instrument_aircraft_turnslip', 
		'mts:mtsofficialpack.instrument_aircraft_verticalspeed', 
		'mts:mtsofficialpack.instrument_car_clock', 
		'mts:mtsofficialpack.instrument_car_electric',
		'mts:mtsofficialpack.instrument_car_enginetemp_c', 
		'mts:mtsofficialpack.instrument_car_enginetemp_f', 
		'mts:mtsofficialpack.instrument_car_fuelqty', 
		'mts:mtsofficialpack.instrument_car_gear', 
		'mts:mtsofficialpack.instrument_car_oilpressure_b', 
		'mts:mtsofficialpack.instrument_car_oilpressure_p', 
		'mts:mtsofficialpack.instrument_car_spedometer_blk', 
		'mts:mtsofficialpack.instrument_car_spedometer_kph', 
		'mts:mtsofficialpack.instrument_car_spedometer_mph', 
		'mts:mtsofficialpack.instrument_car_tachometer', 
		'mts:mtsofficialpack.instrument_misc_mud'
	]);


	// Belroft Motors
	const adventure = ['black', 'black_gray', 'blue', 'blue_white', 'brown', 'cherry_red', 'cherry_tan', 'copper',
		'cyan', 'emerald', 'gray', 'gray_brown', 'purple', 'red', 'tan', 'white', 'yellow', 'police_black', 'police_blue',
		'ambulance_green_yellow', 'ambulance_orange', 'ambulance_red'];
	adventure.forEach(adv => {
		event.add('mts:adventure', `mts:belroftmotors.adventure_${adv}`)
	})

	const bullfrog = ['blue', 'cyan', 'emerald', 'gray', 'gray_classy', 'gray_classy_red', 'green', 'legacy_blue',
		'orange', 'purple', 'red', 'yellow'];
	bullfrog.forEach(bf => {
		event.add('mts:bullfrog', `mts:belroftmotors.bullfrog_${bf}`)
	})

	const citadel = ['black', 'blue', 'brown', 'cherry_red', 'copper', 'cyan', 'emerald', 'gray', 'green', 'khaki',
		'marine', 'olive', 'purple', 'red', 'tan', 'white', 'yellow']
	citadel.forEach(c => {
		event.add('mts:citadel', `mts:belroftmotors.citadel_${c}`)
	})

	const corallum = ['black', 'black_phantom', 'blue', 'brown', 'cherry_red', 'copper', 'coral', 'coralius', 'cyan',
		'emerald', 'gray', 'khaki', 'khaki_steelie', 'marine', 'olive', 'olive_steelie', 'purple', 'red', 'steelie',
		'tan', 'white', 'yellow', 'police_black', 'police_blue', 'police_green', 'police_orange'];
	corallum.forEach(c => {
		event.add('mts:corallum', `mts:belroftmotors.corallum_${c}`)
	})

	const fisker = ['black', 'blue', 'brown', 'cherry_red', 'copper', 'cyan', 'emerald', 'gray', 'khaki', 'marine', 'green',
		'olive', 'purple', 'red', 'tan', 'white', 'yellow'];
	fisker.forEach(f => {
		event.add('mts:fisker', `mts:belroftmotors.fisker_type_a_${f}`)
		// not a fisker but it has the same colors
		event.add('mts:dry_van', `mts:belroftmotors.trailer_dry_van_${f}`)
		event.add('mts:tanker', `mts:belroftmotors.trailer_tanker_${f}`)
	})

	const keeper = ['black', 'blue', 'brown', 'cherry_red', 'copper', 'cyan', 'emerald', 'gray', 'green', 'khaki', 'marine',
		'olive', 'police_black', 'police_blue', 'police_green', 'purple', 'red', 'tan', 'white', 'yellow', 'fire_chief'];
	keeper.forEach(k => {
		event.add('mts:keeper', `mts:belroftmotors.keeper_${k}`)
	})

	const brotchen = ['black', 'blue', 'brown', 'cherry_red', 'copper', 'cyan', 'emerald', 'gray', 'green',
		'khaki', 'marine', 'olive', 'purple', 'red', 'tan', 'white', 'yellow'];
	brotchen.forEach(n => {
		event.add('mts:brotchen', `mts:belroftmotors.brotchen_${n}`)
	})

	const silver = ['black', 'blue', 'cherry_red', 'copper', 'green', 'khaki', 'marine', 'olive', 'purple',
		'red', 'white', 'yellow']
	silver.forEach(s => {
		event.add('mts:silver', `mts:belroftmotors.silver_${s}`)
	})

	const paragon = ['andesite', 'black', 'blue', 'brown', 'cherry_red', 'copper', 'cyan', 'dandelion', 'emerald',
		'gray', 'green', 'khaki', 'marine', 'morning_grass', 'olive', 'purple', 'red', 'sea_breeze', 'sunrise',
		'tan', 'white', 'yellow']
	paragon.forEach(p => {
		event.add('mts:paragon', `mts:belroftmotors.paragon_${p}`)
	})

	const starfish = ['black', 'black_red', 'blue', 'brown', 'cherry_red', 'copper', 'coral', 'cyan', 'emerald',
		'gray', 'green', 'khaki', 'marine', 'olive', 'phantom', 'purple', 'purple_black', 'red', 'tan', 'white', 'yellow']
	starfish.forEach(s => {
		event.add('mts:starfish', `mts:belroftmotors.starfish_${s}`)
	})

	event.add('mts:all_vehicles', [
		'#mts:bell206',
		'#mts:bell47g',
		'#mts:comanche',
		'#mts:e500',
		'#mts:firetruck',
		'#mts:fordmustang69',
		'#mts:gmcbrig',
		'#mts:merc230',
		'#mts:pzl37los',
		'#mts:pzlp11',
		'#mts:quad',
		'#mts:scout',
		'#mts:skyhawk',
		'#mts:trimotor',
		'#mts:vulcanair',
		'#mts:brigtrailers',
		'#mts:adventure',
		'#mts:bullfrog',
		'#mts:citadel',
		'#mts:corallum',
		'#mts:fisker',
		'#mts:dry_van',
		'#mts:tanker',
		'#mts:keeper',
		'#mts:brotchen',
		'#mts:silver',
		'#mts:paragon',
		'#mts:starfish'
	]);
}

function registerImmersiveVehiclesBlockTags(event) {

	event.add('gtceu:mineable/pickaxe_or_wrench', [
		'mts:mtsofficialpack.sign_speedlimit',
		'mts:mtsofficialpack.sign_stop',
		'mts:mtsofficialpack.sign_turn_left',
		'mts:mtsofficialpack.sign_turn_right',
		'mts:mtsofficialpack.sign_wrongway',
		'mts:mtsofficialpack.sign_yield',
		'mts:mtsofficialpack.signalcontroller',
		'mts:mtsofficialpack.pole_crossingsignal',
		'mts:mtsofficialpack.pole_flashingsignal_red',
		'mts:mtsofficialpack.pole_flashingsignal_yellow',
		'mts:mtsofficialpack.pole_trafficsignal',
		'mts:mtsofficialpack.trafficcone',
		'mts:mtsofficialpack.pole_core',
		'mts:mtsofficialpack.pole_streetlight',
		'mts:mtsofficialpack.sign_bump',
		'mts:mtsofficialpack.sign_cow',
		'mts:mtsofficialpack.sign_crosswalk',
		'mts:mtsofficialpack.sign_deadend',
		'mts:mtsofficialpack.sign_donotenter',
		'mts:mtsofficialpack.sign_entryforbidden',
		'mts:mtsofficialpack.sign_highway',
		'mts:mtsofficialpack.sign_highwayend',
		'mts:mtsofficialpack.sign_left_direction',
		'mts:mtsofficialpack.sign_mts',
		'mts:mtsofficialpack.sign_noparking',
		'mts:mtsofficialpack.sign_oneway_left',
		'mts:mtsofficialpack.sign_oneway_right',
		'mts:mtsofficialpack.sign_priority',
		'mts:mtsofficialpack.sign_priorityend',
		'mts:mtsofficialpack.sign_restrictionsend',
		'mts:mtsofficialpack.sign_right_direction',
		'mts:mtsofficialpack.sign_route',
		'mts:mtsofficialpack.telephonebooth',
		'mts:mtsofficialpack.beacon_top',
		'mts:mtsofficialpack.beacon_tower_standard',
		'mts:mtsofficialpack.beacon_tower_inverted',
		'mts:mtsofficialpack.fluidloader',
		'mts:mtsofficialpack.fluidunloader',
		'mts:mtsofficialpack.itemloader',
		'mts:mtsofficialpack.itemunloader',
		'mts:mtsofficialpack.fuelpump',
		'mts:mts.charger',
		'mts:mts.fuelpump'
	]);
}

function registerImmersiveVehiclesEntityTags(event) {	
	event.add('tfg:ignores_cacti', 'mts:builder_existing')
	event.add('tfg:ignores_cacti', 'mts:builder_rendering')
	event.add('tfg:ignores_cacti', 'mts:builder_seat')
}