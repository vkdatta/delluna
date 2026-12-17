export const name="battery-plus-fill";
export const id="dl_45e532dc2086486085e7";
export const url=new URL("../icons/mobile/battery/battery-plus/battery-plus-fill.svg?v=eabea59af736f9d93c23716dca8d3b88cbee85acd63e202d3fb612558e00bf05",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
