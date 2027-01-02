export const name="thermostat-carbon-fill";
export const id="dl_55331ac23adf0718d1da";
export const url=new URL("../icons/smart-home/climate-hvac/thermostat-carbon/thermostat-carbon-fill.svg?v=fe23dd4619316d0f9a4dc67c881138fd77a42702fe210b2ca5fde3f1e486a715",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
