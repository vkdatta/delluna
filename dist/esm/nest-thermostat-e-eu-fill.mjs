export const name="nest-thermostat-e-eu-fill";
export const id="dl_5a9d2541073187ba256d";
export const url=new URL("../icons/smart-home/nest-devices/nest-thermostat-e-eu/nest-thermostat-e-eu-fill.svg?v=3a2593c87d5a05e40218757eb05cc8c2bd5af8b4b4733789b900543ba92114a5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
