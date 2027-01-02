export const name="door-sensor-fill";
export const id="dl_23bba03e241e7c2b0917";
export const url=new URL("../icons/smart-home/doors-windows-furniture/door-sensor/door-sensor-fill.svg?v=3a407498f5fc112ec4310146508bff0822c08b3eea5e258fbae44a5af543613d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
