Events.on(ClientLoadEvent, e => {
    const mine = Vars.content.planet("oleksiyresprites-mechara");

    const allow = c => {
        // empty means "shown everywhere", so leave those alone
        if(!c.shownPlanets.isEmpty()) c.shownPlanets.add(mine);
        if(!c.databaseTabs.isEmpty()) c.databaseTabs.add(mine);
    };

    Vars.content.items().each(c => allow(c));
    Vars.content.liquids().each(c => allow(c));
    Vars.content.blocks().each(c => allow(c));
    Vars.content.units().each(c => allow(c));

    Log.info("All content added to " + mine.name);
});
Events.on(ClientLoadEvent, e => {
    const mine = Vars.content.planet("oleksiyresprites-zemla");

    const allow = c => {
        // empty means "shown everywhere", so leave those alone
        if(!c.shownPlanets.isEmpty()) c.shownPlanets.add(mine);
        if(!c.databaseTabs.isEmpty()) c.databaseTabs.add(mine);
    };

    Vars.content.items().each(c => allow(c));
    Vars.content.liquids().each(c => allow(c));
    Vars.content.blocks().each(c => allow(c));
    Vars.content.units().each(c => allow(c));

    Log.info("All content added to " + mine.name);
});
