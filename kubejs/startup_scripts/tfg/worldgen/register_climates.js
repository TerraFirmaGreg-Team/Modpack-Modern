"use strict";


const $ICalendar = Java.loadClass('net.dries007.tfc.util.calendar.ICalendar')
const $LerpFloatLayer = Java.loadClass('net.dries007.tfc.world.chunkdata.LerpFloatLayer')

const TICKS_IN_HOUR = $ICalendar.TICKS_IN_HOUR;
const TICKS_IN_DAY = $ICalendar.TICKS_IN_DAY;
const SIX_TIMES_TICKS_IN_HOUR = TICKS_IN_HOUR * 6;

const TWO_PI = JavaMath.PI * 2;

const OXYGENATED_TEMP = 15;

global.NETHER_HEIGHT = 208;

// Not actually planet size, just the block distance between the minimum and maximum climate extremes
// (The overworld is 20000 by default)
// ** These need to match IrisModernExclusiveUniformsMixin in TFG-Core! **
global.MOON_PLANET_SIZE = 5000;
global.MARS_PLANET_SIZE = 10000;
global.VENUS_PLANET_SIZE = 19000;
global.MERCURY_PLANET_SIZE = 8000; // is what it would be if it was still intact
global.EUROPA_PLANET_SIZE = 4500;

global.MARS_MIN_AVG_TEMP = -110;
global.MARS_MAX_AVG_TEMP = -15;
global.MARS_MIN_AVG_RAIN = -25;
global.MARS_MAX_AVG_RAIN = 13;

global.VENUS_MIN_AVG_TEMP = 454;
global.VENUS_MAX_AVG_TEMP = 474;
global.VENUS_MIN_AVG_RAIN = 350; // Intentionally flipped
global.VENUS_MAX_AVG_RAIN = 450;

function clamp(val, min, max) {
	return Math.min(Math.max(val, min), max);
}

function lerp(x, y, a) {
	return (1 - a) * x + y * a;
}

function invLerp(x, y, a) {
	return (a - x) / (y - x);
}

/**
 * allows runtime control of wind vector; called every tick
 * @returns {Object} singleton manager object
 */
global.getMarsClimateController = function () {
	if (!global._MARS_CLIMATE_CONTROLLER) {
		console.info("Initializing MARS_CLIMATE_CONTROLLER...");
		global._MARS_CLIMATE_CONTROLLER = {
			windX: 0,
			windZ: 0,

			getWind: function () {
				return { x: this.windX, z: this.windZ };
			},

			setWind: function (vector) {
				this.windX = vector.x;
				this.windZ = vector.z;
			},

			createWindCallback: function (builder) {
				var self = this;
				return function (level, pos, calendarTicks) {
					const strength = Math.max(0, Math.sin(calendarTicks / 10000) - 0.4) * 1.2;

					const newX = Math.cos(calendarTicks / 2400) * strength;
					const newZ = Math.sin(calendarTicks / 2400) * strength;

					self.setWind({x: newX, z: newZ});
					return builder.vector(newX, newZ);
				};
			},

			createFogCallback: function (builder) {
				var self = this;
				return function (level, pos, calendarTicks) {
					const wind = self.getWind();
					const strength = Math.hypot(wind.x, wind.z);
					if (strength < 0.2)
						return 0;
					else
						return Math.max(0, strength);
				}
			}
		};
	}
	return global._MARS_CLIMATE_CONTROLLER;
};


/**
 * @param {number} averageTemp Output from calcAverageTemp
 * @param {number} seaLevel The average Y level of the planet surface
 * @param {number} playerY The current Y level of the player
 * @param {number} calendarTicks Pass from the callback
 * @param {number} tempRange Difference between the min/max temp at this latitude and the average.
 * (ex: if average is 0c and min is -15 and max is 15, tempRange should be 15)
 * @param {number} coreTemp Constant temperature at bedrock level
 * @param {number} coreTempMult How much the coreTemp affects the bedrock level. 0 for a dead planet, 1 for the earth.
 * @param {number} transitionY The Y level at which the current temp = the average temp
 * @param {number} bedrockY The Y level of the planet's bedrock level
 * @returns {number}
 */
function calcCurrentTemp(averageTemp, seaLevel, playerY, calendarTicks, tempRange, coreTemp, coreTempMult, transitionY, bedrockY) {

	let dayTicks = ((calendarTicks - SIX_TIMES_TICKS_IN_HOUR) % TICKS_IN_DAY);
	let dayPercent = dayTicks / TICKS_IN_DAY

	let tempDiff = Math.sin(dayPercent * TWO_PI) * tempRange;

	if (playerY > seaLevel) {

		// This is taken from TFC's OverworldClimateModel.java
		let elevationTemp = clamp((playerY - seaLevel) * 0.16225, 0, 17.822);
		return averageTemp - elevationTemp + tempDiff;
	} else if (playerY > transitionY) {
		let dailyInfluence = clamp(invLerp(seaLevel, playerY, transitionY) * 3.0 - 2.0, 0, 1);
		return averageTemp + lerp(tempDiff, dailyInfluence, 0);
	} else {
		let bedrockTemp = lerp(averageTemp, coreTemp, coreTempMult);
		let depthInfluence = invLerp(bedrockY, transitionY, playerY) * coreTempMult;
		return lerp(bedrockTemp, averageTemp, depthInfluence);
	}
}

/**
 * @param {number} playerZ The current Z level of the player
 * @param {number} scale The size of the planet, from the south pole to the north (20k on earth with default TFC settings)
 * @param {number} min The average value at the poles
 * @param {number} max The average value at the equator
 * @returns {number}
 */
function calcAverage(playerZ, scale, min, max) {

	let relative = (playerZ / (scale * -1)) + 0.5;

	// relative is now 1 for peak -z, 0 for peak +z

	let smoothed = Math.cos(relative * JavaMath.PI);

	// smoothed is now -1 for peak -z, 1 for peak +z

	let halfDiff = (min - max) / -2;

	let temp = (smoothed * halfDiff) - (halfDiff - max);

	return temp;
}


TFCEvents.registerClimateModel(event => {

	event.register('tfg:nether_climate', builder => {
		builder.setCurrentTemperatureCalculation((level, pos, calendarTicks, daysInMonth) => {
			return clamp(80.0 * Math.pow(0.983, pos.y) + 20.0, 20, 100);
		})

		builder.setAverageTemperatureCalculation((level, pos) => {
			return clamp(80.0 * Math.pow(0.983, pos.y) + 20.0, 20, 100);
		})

		builder.setAverageRainfallCalculation((level, pos) => {
			return lerp(-200, 500, pos.y / global.NETHER_HEIGHT);
		})

		builder.setAirFog((level, pos, calendarTicks) => 0)
		builder.setWaterFog((level, pos, calendarTicks) => 1)
		builder.setWindVector((level, block, calendarTicks) => builder.vector(0.05, 0.05))
	})

	event.register('tfg:orbit_climate', builder => {
		builder.setCurrentTemperatureCalculation((level, pos, calendarTicks, daysInMonth) => -270)
		builder.setAverageTemperatureCalculation((level, pos) => -270)
		builder.setAverageRainfallCalculation((level, pos) => 0)
		builder.setAirFog((level, pos, calendarTicks) => 0)
		builder.setWaterFog((level, pos, calendarTicks) => 1)
		builder.setWindVector((level, block, calendarTicks) => builder.vector(0, 0))
	})

	event.register('tfg:moon_climate', builder => {
		// A source says the moon's equator is 120c at day and -130c at night
		builder.setCurrentTemperatureCalculation((level, pos, calendarTicks, daysInMonth) => {
			return calcCurrentTemp(-5, 60, pos.y, calendarTicks, 125, 0, 0, 20, 0)
		})

		builder.setAverageTemperatureCalculation((level, pos) => -5)
		builder.setAverageRainfallCalculation((level, pos) => 0)
		builder.setAirFog((level, pos, calendarTicks) => 0)
		builder.setWaterFog((level, pos, calendarTicks) => 1)
		builder.setWindVector((level, block, calendarTicks) => builder.vector(0, 0))
	})

	event.register('tfg:mars_climate', builder => {

		builder.setCurrentTemperatureCalculation((level, pos, calendarTicks, daysInMonth) => {
			// average of -110 at night, -15 at day
			let avgTemp = calcAverage(pos.z, global.MARS_PLANET_SIZE, global.MARS_MIN_AVG_TEMP, global.MARS_MAX_AVG_TEMP);
			// +- 45 based on latitude, down to -10 at bedrock
			return calcCurrentTemp(avgTemp, 88, pos.y, calendarTicks, 45, -10, 0.5, 0, -32);
		})

		builder.setAverageTemperatureCalculation((level, pos) => {
			// Earth is 10k to each pole, and mars is about half as big as earth, so 5k to each pole sounds good
			return calcAverage(pos.z, global.MARS_PLANET_SIZE, global.MARS_MIN_AVG_TEMP, global.MARS_MAX_AVG_TEMP);
		})

		builder.setAverageRainfallCalculation((level, pos) => {
			// irl mars' poles have a snowfall of 0.13mm but that's barely noticeable here.
			// Use a negative rainfall to stop it snowing closer to the equator. TFC clamps negatives to zero so it's fine
			return calcAverage(pos.x, global.MARS_PLANET_SIZE, global.MARS_MIN_AVG_RAIN, global.MARS_MAX_AVG_RAIN)
		})

		builder.setWaterFog((level, pos, calendarTicks) => 1);

		const controller = global.getMarsClimateController();
		builder.setAirFog(controller.createFogCallback(builder));
		builder.setWindVector(controller.createWindCallback(builder));
	})

	event.register('tfg:venus_climate', builder => {

		builder.setCurrentTemperatureCalculation((level, pos, calendarTicks, daysInMonth) => {
			let avgTemp = calcAverage(pos.z, global.VENUS_PLANET_SIZE, global.VENUS_MIN_AVG_TEMP, global.VENUS_MAX_AVG_TEMP);
			return calcCurrentTemp(avgTemp, 58, pos.y, calendarTicks, 10, 670, 0.9, 0, -64);
		})

		// Add a little variation for these
		builder.setAverageTemperatureCalculation((level, pos) => {
			return calcAverage(pos.z, global.VENUS_PLANET_SIZE, global.VENUS_MIN_AVG_TEMP, global.VENUS_MAX_AVG_TEMP);
		})

		builder.setAverageRainfallCalculation((level, pos) => {
			return calcAverage(pos.x, global.VENUS_PLANET_SIZE / 4, global.VENUS_MIN_AVG_RAIN, global.VENUS_MAX_AVG_RAIN);
		})

		// Just reuse the overworld wind but adjust it a little
		builder.setWindVector((level, block, calendarTicks) => {
			let vec = TFGHelpers.getOverworldWind(level, block, calendarTicks, 58);
			return builder.vector(vec.x / 2.0, vec.y / 2.0);
		})

		builder.setAirFog((level, pos, calendarTicks) => 0)
		builder.setWaterFog((level, pos, calendarTicks) => 1)
	})

	event.register('tfg:mercury_climate', builder => {
		// Wikipedia says -173c to 427c at 0 long 0 lat
		builder.setCurrentTemperatureCalculation((level, pos, calendarTicks, daysInMonth) => {
			// There's no "underground" or "surface" so skip the parts of calcCurrentTemp that do that
			let dayPercent = ((calendarTicks - SIX_TIMES_TICKS_IN_HOUR) % TICKS_IN_DAY) / TICKS_IN_DAY
			return 127 - (Math.sin(dayPercent * TWO_PI) * 300);
		})

		builder.setAverageTemperatureCalculation((level, pos) => 167)
		builder.setAverageRainfallCalculation((level, pos) => 0)
		builder.setAirFog((level, pos, calendarTicks) => 0)
		builder.setWaterFog((level, pos, calendarTicks) => 1)
		builder.setWindVector((level, block, calendarTicks) => builder.vector(0, 0))
	})
	
	// TODO: europa climate stuff
	event.register('tfg:europa_climate', builder => {
		// Wikipedia says -223 to -148
		builder.setCurrentTemperatureCalculation((level, pos, calendarTicks, daysInMonth) => {
			//return calcCurrentTemp(-185, 400, pos.y, calendarTicks, 37.5, -50, 0.5, 300, -32)

			// TODO: Figure out how to make surface water freeze but below-surface water stay liquid
			// (change the number in ad_astra/planets/glacio.json too)
			return 10;
		})

		builder.setAverageTemperatureCalculation((level, pos) => 10 /*-171*/)
		builder.setAverageRainfallCalculation((level, pos) => 0)
		builder.setAirFog((level, pos, calendarTicks) => 0)
		builder.setWaterFog((level, pos, calendarTicks) => 1)
		builder.setWindVector((level, block, calendarTicks) => builder.vector(0, 0))
	})
})