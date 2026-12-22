export const name="nest-thermostat-e-eu";
export const id="dl_5c3801ad01d8a7616a5e";
export const url=new URL("../icons/smart-home/nest-devices/nest-thermostat-e-eu/nest-thermostat-e-eu.svg?v=7b2b77bb17b14c47125e6890aea6a784940dd2b8c9a964a48ef3249cca77cdd8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
