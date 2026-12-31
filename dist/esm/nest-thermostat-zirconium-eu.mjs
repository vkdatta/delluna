export const name="nest-thermostat-zirconium-eu";
export const id="dl_4f0f1102ac4d79158fee";
export const url=new URL("../icons/smart-home/nest-devices/nest-thermostat-zirconium-eu/nest-thermostat-zirconium-eu.svg?v=8e060c1fa5aa2507ab91d45acd3e961303a24e74923cdbfdef0960fe8626ba8c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
