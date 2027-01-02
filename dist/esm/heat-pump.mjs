export const name="heat-pump";
export const id="dl_d71b2b6ee397125216c5";
export const url=new URL("../icons/smart-home/climate-hvac/heat-pump/heat-pump.svg?v=64c84460b7e344be76c2c573a797507758acfe41bc2da4ceede22833acc3fa17",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
