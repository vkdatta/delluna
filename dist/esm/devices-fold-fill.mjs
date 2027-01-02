export const name="devices-fold-fill";
export const id="dl_f05fbfde823b849c45d3";
export const url=new URL("../icons/devices/computers/devices-fold/devices-fold-fill.svg?v=eaf240cbfe9f455d0b18e4596d3f0f889226bc2c23cf8bf87edd8438c0dfff9d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
