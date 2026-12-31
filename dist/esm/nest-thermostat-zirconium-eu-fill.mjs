export const name="nest-thermostat-zirconium-eu-fill";
export const id="dl_bc171acb5b5f88398397";
export const url=new URL("../icons/smart-home/nest-devices/nest-thermostat-zirconium-eu/nest-thermostat-zirconium-eu-fill.svg?v=1563d537261346900b0d7ec6fafcb74e0ae950bf8a208861803fbb976e778e2f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
