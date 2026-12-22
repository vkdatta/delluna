export const name="thermostat-carbon-fill";
export const id="dl_55331ac23adf0718d1da";
export const url=new URL("../icons/smart-home/climate-hvac/thermostat-carbon/thermostat-carbon-fill.svg?v=ca50f58eaa2c96cd814c40c0528c30c34d28888f48e5040f0c62b7dc32859d37",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
