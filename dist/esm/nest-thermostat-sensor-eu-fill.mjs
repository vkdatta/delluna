export const name="nest-thermostat-sensor-eu-fill";
export const id="dl_35b388d0d49bae84b7ff";
export const url=new URL("../icons/smart-home/nest-devices/nest-thermostat-sensor-eu/nest-thermostat-sensor-eu-fill.svg?v=8dd85a8e39e0fef655f894035c49d081de11fd5ffd020db5249f1ad857461fb9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
