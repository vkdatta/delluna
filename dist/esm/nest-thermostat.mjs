export const name="nest-thermostat";
export const id="dl_a0581f258e951c87ea64";
export const url=new URL("../icons/smart-home/nest-devices/nest-thermostat/nest-thermostat.svg?v=33f8d3e7baec097a2db039e42f9e9a9177efd4b165d971074312e79f22ca0f38",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
