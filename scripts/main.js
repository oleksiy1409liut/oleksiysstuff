const PLANET = "mechara"; // file name without .hjson

Events.on(WorldLoadEvent, e => {
    Core.app.post(() => {
        const s = Vars.state.rules.sector;
        if(s == null || !s.planet.name.endsWith(PLANET)) return;

        Vars.state.rules.planet = Planets.sun;
        Vars.state.rules.env = Vars.defaultEnv;
        Vars.state.rules.hiddenBuildItems.clear();
        Vars.ui.hudfrag.blockfrag.rebuild();
    });
});
