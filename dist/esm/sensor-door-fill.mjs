export const name="sensor-door-fill";
export const id="dl_aa72b3707600a3627a1c";
export const url=new URL("../icons/smart-home/sensors-detectors/sensor-door/sensor-door-fill.svg?v=ef8a8efe05763066872e5a9103416d6aef0022f623f30b0f86c3cf669b068080",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
