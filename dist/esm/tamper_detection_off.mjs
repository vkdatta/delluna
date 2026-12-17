export const name="tamper_detection_off";
export const id="dl_e9109b2360f580e1fc1c";
export const url=new URL("../icons/smart-home/sensors-detectors/tamper_detection_off/tamper_detection_off.svg?v=f7030055db72a2c720bc4b224a3bc50a6ebb3908fc710b594c27d18a7a01dad4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
