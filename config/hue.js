/**
 * @file     hue.js
 * @author   Noah Hong Mayers | 202430525@edu.clg.qc.ca
 * @version  1.0
 * @date     Dec 15 2026
 * @brief    Phillips Hue Exported Control functions 
 */

/** =============[ Developped by GPT-6 Luna]============= */

const Hue = require("philips-hue");

const hue = new Hue();

hue.bridge = "172.17.15.186";
hue.username = "eh2vFDCTdlFWhpyUQdYMXqlpe26BU1WitQuyQEy2";

const lights = {
    left: 2,
    middle: 3,
    right: 1,
    strip: 4
};

function setLight(light, state) {
    if (state) {
        return hue.light(lights[light]).on();
    } else {
        return hue.light(lights[light]).off();
    }
}

async function setColor(light, color) {
    const r = parseInt(color.substring(1, 3), 16) / 255;
    const g = parseInt(color.substring(3, 5), 16) / 255;
    const b = parseInt(color.substring(5, 7), 16) / 255;

    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const delta = max - min;

    let h = 0;

    if (delta !== 0) {
        if (max === r)
            h = ((g - b) / delta) % 6;
        else if (max === g)
            h = (b - r) / delta + 2;
        else
            h = (r - g) / delta + 4;
    }

    h *= 60;

    if (h < 0) h += 360;

    const s = max === 0 ? 0 : delta / max;

    return hue.light(lights[light]).setState({
        on: true,
        hue: Math.round(h / 360 * 65535),
        sat: Math.round(s * 254),
        bri: Math.max(1, Math.round(max * 254))
    });
}

module.exports = { setLight, setColor };