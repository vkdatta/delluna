export const name="nest-thermostat-sensor-eu";
export const id="dl_e67d9c3f5f3a18bc8cd2";
export const url=new URL("../icons/smart-home/nest-devices/nest-thermostat-sensor-eu/nest-thermostat-sensor-eu.svg?v=be81d35df551f1865319b9b9f39704d1940c6d7d9cbb1a32fa4dbbe1b916a854",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
