export const name="nest-thermostat-e-eu";
export const id="dl_5c3801ad01d8a7616a5e";
export const url=new URL("../icons/smart-home/nest-devices/nest-thermostat-e-eu/nest-thermostat-e-eu.svg?v=85213cc098d4136b8ef69ee4779c89d999294470454dbbc02d32ddef60877a51",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
