export const name="voting-chip-fill";
export const id="dl_a2fe5474d407f27f2ca8";
export const url=new URL("../icons/devices/hardware-components/voting-chip/voting-chip-fill.svg?v=7f91351ae7fbff605e54b0f0cb267a58084522f32d5ab1eb9475486e9318c9c2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
