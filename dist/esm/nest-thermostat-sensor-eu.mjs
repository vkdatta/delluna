export const name="nest-thermostat-sensor-eu";
export const id="dl_e67d9c3f5f3a18bc8cd2";
export const url=new URL("../icons/smart-home/nest-devices/nest-thermostat-sensor-eu/nest-thermostat-sensor-eu.svg?v=63ac4507b1f25a25f63fd2eaf626d486636197c1e0a058476059132dbe173836",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
