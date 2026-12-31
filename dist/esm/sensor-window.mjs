export const name="sensor-window";
export const id="dl_a9290c739799a2b425a2";
export const url=new URL("../icons/smart-home/sensors-detectors/sensor-window/sensor-window.svg?v=431c59ddbfa3887d32f2abdf1cdcecb424c96cc1d9653f20c782350fa82e354b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
