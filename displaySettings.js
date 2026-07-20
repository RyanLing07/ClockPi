// Shared display settings (brightness + volume), used by every page.
// Values persist in localStorage so they hold across kiosk reboots.
// Brightness is a software fake -- it dims the rendered page with a CSS
// filter, it does not touch the Pi's actual backlight.

const BRIGHTNESS_LEVELS = [1, 0.75, 0.5, 0.25];
const VOLUME_LEVELS = [1, 0.75, 0.5, 0.25, 0];

function getBrightness() {
    const stored = parseFloat(localStorage.getItem("brightness"));
    return BRIGHTNESS_LEVELS.includes(stored) ? stored : BRIGHTNESS_LEVELS[0];
}

function getVolume() {
    const stored = parseFloat(localStorage.getItem("volume"));
    return VOLUME_LEVELS.includes(stored) ? stored : VOLUME_LEVELS[0];
}

function applyBrightness() {
    document.documentElement.style.filter = "brightness(" + getBrightness() + ")";
}

applyBrightness();
