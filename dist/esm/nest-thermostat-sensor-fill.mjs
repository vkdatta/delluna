export const name="nest-thermostat-sensor-fill";
export const id="dl_47f0026c3118a1bfa0f8";
export const url=new URL("../icons/smart-home/nest-devices/nest-thermostat-sensor/nest-thermostat-sensor-fill.svg?v=d4700a46a2eadff5ed62d2aa8e744a05dccc9a04b88757c894bd0c97c78798e8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
