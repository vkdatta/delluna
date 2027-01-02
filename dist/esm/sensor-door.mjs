export const name="sensor-door";
export const id="dl_4b13862b4b45c9edc03b";
export const url=new URL("../icons/smart-home/sensors-detectors/sensor-door/sensor-door.svg?v=99dbc09ff6fe49d1e9e4be4d5cacd5468cc488a74348487f46d8f3658b22fd54",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
