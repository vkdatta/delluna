export const name="motion-sensor-active-fill";
export const id="dl_1401644292a3550a9565";
export const url=new URL("../icons/smart-home/sensors-detectors/motion-sensor-active/motion-sensor-active-fill.svg?v=7ce1c6de6262df46ece16dbf245cb7fe97b6dcbdd0523e5d0bbbed1ad5581ee7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
