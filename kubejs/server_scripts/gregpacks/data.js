// priority: 0
"use strict";

function registerGregpacksData(event) {

	// TODO WHEN UPDATED 
	if (!Platform.isLoaded("gregpacks"))
		return;

	event.itemSize('gregpacks:basic_omnipack', 'huge', 'very_heavy')
	event.itemSize('gregpacks:advanced_omnipack', 'huge', 'very_heavy')
	event.itemSize('gregpacks:elite_omnipack', 'huge', 'very_heavy')
	
}