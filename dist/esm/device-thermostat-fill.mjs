export const name="device-thermostat-fill";
export const id="dl_b3adefb78ff7f7e7b042";
export const url=new URL("../icons/smart-home/climate-hvac/device-thermostat/device-thermostat-fill.svg?v=ce895dd02ce39d48b1a7dcd51c5989ca248d0453660eadbb72542c9066069885",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
