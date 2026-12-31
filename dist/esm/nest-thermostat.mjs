export const name="nest-thermostat";
export const id="dl_a0581f258e951c87ea64";
export const url=new URL("../icons/smart-home/nest-devices/nest-thermostat/nest-thermostat.svg?v=cc90eff34fa9bb2a8b4c78478efb9d3cec4ce0cc48c659ff957a3bbff0d8cbbf",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
