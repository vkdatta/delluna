export const name="minor-crash-fill";
export const id="dl_cf58beb9a2c61f7ce3d0";
export const url=new URL("../icons/transport/traffic-roads-fuel/minor-crash/minor-crash-fill.svg?v=fc656643cd51111f4b16398268755c8e9196dbefa8ccc8e4c189b5edc491bce9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
