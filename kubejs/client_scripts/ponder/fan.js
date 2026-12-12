Ponder.registry((event) => {
    const fans = Ingredient.of(/^greate:.*_fan$/).itemIds;
    event.create(fans).scene(
        "fan_processing",
        "Processing Items using Encased Fans",
		"tfg:fan",
        (scene, util) => {

		scene.configureBasePlate(0, 0, 5);
        scene.showBasePlate();
		
		const fan = util.grid.at(4, 2, 2);
		scene.world.showSection(fan, Direction.DOWN);
		scene.world.showSection([5, 0, 2, 5, 2, 2], Direction.UP);
		scene.idle(20);

		scene
			.text(80, "IN §l§5TF§8G§r, to wash items with an encased fan, you need to pump water into it.")
            .independent(0)
            .attachKeyFrame();
		
		scene.idle(60);
		scene.world.showSection([4, 1, 0, 4, 1, 4], Direction.UP);
		scene.world.showSection([4, 2, 4, 4, 3, 4], Direction.UP);
		scene.world.showSection([5, 1, 3], Direction.UP);
		scene.idle(20);
		scene.world.modifyBlockEntityNBT([4, 1, 4], (nbt) => {
			nbt.TankContent = {
				Amount: 64000,
				FluidName: "minecraft:water"
			};
		});
		scene.idle(60);

		scene
			.text(80, "You may use distilled water for better results.", util.vector.topOf(4, 1, 4))
            .independent(0);
		
		scene.idle(30);
			
		scene.world.modifyBlockEntityNBT([4, 1, 4], (nbt) => {
			nbt.TankContent = {
				Amount: 64000,
				FluidName: "gtceu:distilled_water"
			};
		});		
		scene.world.modifyBlockEntityNBT(fan, (nbt) => {
			nbt.InputTanks = [
				{
					TankContent: {
						Amount: 2000,
						FluidName: "gtceu:distilled_water"
					}
				}
			]
		});
		scene.idle(100);
		
		
		scene
			.text(100, "You also need to set a corresponding circuit number on the fan depending on the liquid used.", util.vector.topOf(fan))
            .attachKeyFrame();
		scene.idle(40);
		const circuit = util.vector.blockSurface(fan, Direction.UP).add(0, 1/16, 0);
		scene.overlay.showFilterSlotInput(circuit, Direction.UP, 70);
		
		scene
			.showControls(70, util.vector.topOf(fan), "down")
			//.rightClick()
			.withItem("gtceu:programmed_circuit");
		scene.idle(80);

        const depot = [1, 1, 2];
		const procore = "gtceu:crushed_copper_ore";
		const washore = "create:crushed_raw_copper";
                
		
		scene.world.showSection(depot, Direction.UP);
		scene.idle(10);
		scene
			.text(70, "Item processing requires items to be placed on a depot...", util.vector.topOf(depot))
            .attachKeyFrame();
		scene.idle(40);
		let itemEntity = scene.world.createItemEntity([1.5, 2.5, 2.5], [0, 0, 0], procore);
		scene.idle(10);
		scene.world.removeEntity(itemEntity);
		scene.world.modifyBlockEntityNBT(depot, (nbt) => {
			nbt.HeldItem = {
				Item: {
				id: procore,
				Count: 1
				}
			};
		});              
		
		scene.idle(20);

		scene.world.showSection([2, 1, 0, 2, 1, 4], Direction.UP);
		scene.world.showSection([3, 1, 4, 3, 1, 5], Direction.UP);
		scene.idle(10);
		scene.text(50, "...or a belt.", util.vector.topOf(2,1,2));
		scene.idle(50);

		itemEntity = scene.world.createItemEntity([2.5, 2.5, 3], [0, 0, 0], procore);
		scene.idle(10);
		scene.world.removeEntity(itemEntity);
		scene.world.modifyBlockEntityNBT([2,1,4], (nbt) => {
			nbt.Inventory = {
				Items: [
					{
						Item: {
							id: procore,
							Count: 1
						},
						Pos: 2,
						PrevPos: 2
					}
				],
				PositiveOrder: 1
			};
		}); 
		scene.idle(50);

		scene
			.text(100, "Fan speed affects BOTH processing distance and speed.", util.vector.topOf(fan))
            .colored(PonderPalette.GREEN)
			.attachKeyFrame();
		scene.idle(50);

		
		scene.world.modifyBlockEntityNBT([6, 2, 2], (nbt) => {nbt.Speed = -32;}); 
		scene.world.modifyBlockEntityNBT([5, 2, 2], (nbt) => {nbt.Speed = -32;}); 
		scene.world.modifyBlockEntityNBT([4, 2, 2], (nbt) => {nbt.Speed = -32;}); 
		scene.world.modifyBlockEntityNBT([5, 1, 2], (nbt) => {nbt.Speed = 32;});
		scene.world.modifyBlockEntityNBT([5, 0, 2], (nbt) => {nbt.Speed = -32;});  

		
		scene.world.modifyBlockEntityNBT(depot, (nbt) => {
			nbt.HeldItem = {
				Item: {
				id: washore,
				Count: 1
				}
			};
		});  
		scene.idle(15);

		scene.world.modifyBlockEntityNBT([2,1,4], (nbt) => {
			nbt.Inventory = {
				Items: [
					{
						Item: {
							id: washore,
							Count: 1
						},
						Pos: 3,
						PrevPos: 2
					}
				],
				PositiveOrder: 1
			};
		}); 

        }
    );
});
