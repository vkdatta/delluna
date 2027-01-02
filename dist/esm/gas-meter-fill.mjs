export const name="gas-meter-fill";
export const id="dl_54631ada44ef7050918d";
export const url=new URL("../icons/transport/traffic-roads-fuel/gas-meter/gas-meter-fill.svg?v=2303d0f1a2e12180f1c66d4a2c14633c667a3308a0f5274941017518cc33340e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
