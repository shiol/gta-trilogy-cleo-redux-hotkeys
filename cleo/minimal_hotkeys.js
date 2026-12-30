// CLEO Minimal GTA Trilogy Redux
// GTA III, Vice City and San Andreas (Classic and Definitive Edition).

const supportedGames = [
    "gta3", "vc", "sa",
    "gta3_unreal", "vc_unreal", "sa_unreal"
];

if (!supportedGames.includes(HOST)) {
    exit("Minimal Hotkeys: unsupported game");
}

const isGta3 = HOST === "gta3" || HOST === "gta3_unreal";
const isSanAndreas = HOST === "sa" || HOST === "sa_unreal";
const player = new Player(0);

const isSanAndreasDE = HOST === "sa_unreal";

function restoreHealthAndArmor() {
    if (isGta3) {
        // GTA III has no upgradeable maximum health or armor.
        player.setHealth(Math.max(100, player.getHealth()));
        player.getChar().addArmor(100);
    } else {
        // Refill to the current maximum without increasing that maximum.
        player.increaseMaxHealth(0);
        player.increaseMaxArmor(0);
    }
}

function saveAnywhere() {
    // Saving during a mission can leave the save in an invalid state.
    if (ONMISSION || (isSanAndreas && !player.isControlOn())) {
        const message = "Save unavailable. Finish the mission first.";
        log(message);
        // showTextBox is not supported by Vice City's Definitive Edition.
        if (HOST !== "vc_unreal" && !isSanAndreasDE) showTextBox(message);
        return;
    }

    if (isSanAndreasDE) {
        // These are gameplay guards, not Unreal asset-readiness checks.
        if (Camera.GetFadingStatus() || !Game.HasSaveGameFinished()) {
            log("Minimal Hotkeys: F5 blocked; fade or save-menu request pending.");
            return;
        }

        // Avoid calling ACTIVATE_SAVE_MENU on the JavaScript VM thread.
        // The compiled helper is launched only on F5, on the game thread.
        log("Minimal Hotkeys: F5 dispatching native SA DE save menu.");
        CLEO.runScript("./sa_save_menu.s");
        return;
    }

    Game.ActivateSaveMenu();
}

const hotkeys = [
    { key: 116, action: saveAnywhere },                   // F5
    { key: 117, action: restoreHealthAndArmor },          // F6
    { key: 118, action: () => player.clearWantedLevel() }, // F7
    { key: 119, action: () => player.addScore(10000) }      // F8
];

// Holding a key never repeats its action.
const held = hotkeys.map(() => false);

while (true) {
    wait(30);

    for (let i = 0; i < hotkeys.length; i++) {
        const { key, action } = hotkeys[i];
        const pressed = Pad.IsKeyPressed(key);
        const justPressed = pressed && !held[i];

        held[i] = pressed;

        if (!justPressed) continue;

        try {
            if (!player.isPlaying()) continue;
            action();
        } catch (error) {
            log("Minimal Hotkeys:", String(error));
        }
    }
}
