export const name="nest-thermostat-zirconium-eu-fill";
export const id="dl_bc171acb5b5f88398397";
export const url=new URL("../icons/smart-home/nest-devices/nest-thermostat-zirconium-eu/nest-thermostat-zirconium-eu-fill.svg?v=e7db06e99e9212c14535b5e77446f7a58dbeec691c8ceefaf6ba49d8993fcc2c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
