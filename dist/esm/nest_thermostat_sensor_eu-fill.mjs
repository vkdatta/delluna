export const name="nest_thermostat_sensor_eu-fill";
export const id="dl_35b388d0d49bae84b7ff";
export const url=new URL("../icons/smart-home/nest-devices/nest_thermostat_sensor_eu/nest_thermostat_sensor_eu-fill.svg?v=f2050c2fe6c5c743b0a3bf0948bd1351c540076ff1b49bec3425e7468b6f1e3e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
