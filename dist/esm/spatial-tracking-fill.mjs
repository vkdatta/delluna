export const name="spatial-tracking-fill";
export const id="dl_f85af5f81478e34dbbde";
export const url=new URL("../icons/devices/tablets-wearables/spatial-tracking/spatial-tracking-fill.svg?v=369f9d2383476ad95955835164334a7fa1e52c7e4c31fb7297e7b864d2c3651e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
