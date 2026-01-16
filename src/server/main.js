"use strict";

let db = null;
const config = JSON.parse(loadTextFile('config.json'));

bindEventHandler('onResourceStart', thisResource, (event, resource) => {
    if (server.game != GAME_GTA_IV) {
        console.error(`[${resource.name}] Unfortunately, only GTA IV is supported.`);
        resource.stop();

        return;
    }

    db = module.mysql.connect(
        config.db.host,
        config.db.username,
        config.db.password,
        config.db.database,
        config.db.port
    );
    if (!db) {
        console.error(`[${resource.name}] Failed to connect to the database.`);
        resource.stop();

        return;
    }
});

bindEventHandler('onResourceStop', thisResource, (event, resource) => {
    if (db) {
        db.close();
        db = null;
    }
});