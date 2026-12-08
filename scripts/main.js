const PLANET = "mechara"; // file name without .hjson

Log.info("Mixtech script loaded");

Events.on(WorldLoadEvent, e => {
    Core.app.post(() => {
        const s = Vars.state.rules.sector;
        if(s == null || !s.planet.name.endsWith(PLANET)) return;

        Vars.state.rules.planet = Planets.sun;
        Vars.state.rules.env = Vars.defaultEnv;
        Vars.ui.hudfrag.blockfrag.rebuild();

        Log.info("Mixtech enabled on sector " + s.id);
    });
});
