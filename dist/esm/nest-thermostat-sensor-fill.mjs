export const name="nest-thermostat-sensor-fill";
export const id="dl_47f0026c3118a1bfa0f8";
export const url=new URL("../icons/smart-home/nest-devices/nest-thermostat-sensor/nest-thermostat-sensor-fill.svg?v=5209d66d5a552683af24c17f3a9a20a45d9ead31577df193d11d2115af6138a5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
