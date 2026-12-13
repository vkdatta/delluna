export const name="gpu";
export const id="dl_fb95bcfa515848318491";
export const url=new URL("../icons/devices/hardware-components/gpu/gpu.svg?v=bd366e1e67a1c790d329d4c8044fd18d79bc27d61b4af938d5efa4ebc13eaf64",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
