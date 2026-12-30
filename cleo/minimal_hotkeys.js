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

const guardSaveMenu = HOST === "sa_unreal";
const SAVE_STABLE_MS = 5000;
let freeRoamSince = null;
let lastSaveRequest = null;

function updateSaveGuard() {
    if (!guardSaveMenu) return;
    if (ONMISSION || !player.isPlaying() || !player.isControlOn()) {
        freeRoamSince = null;
    } else if (freeRoamSince === null) {
        freeRoamSince = Date.now();
    }
}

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
        if (HOST !== "vc_unreal") showTextBox(message);
        return;
    }

    if (guardSaveMenu) {
        const now = Date.now();
        if (freeRoamSince === null || now - freeRoamSince < SAVE_STABLE_MS ||
            (lastSaveRequest !== null && now - lastSaveRequest < SAVE_STABLE_MS)) {
            log("Minimal Hotkeys: save unavailable during transition; retry F5 in a few seconds.");
            return;
        }
        // Reset before invoking the native menu, even if the call fails.
        lastSaveRequest = now;
        freeRoamSince = null;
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

    try {
        updateSaveGuard();
    } catch (error) {
        freeRoamSince = null;
    }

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
