export const name="aod-watch-fill";
export const id="dl_a724ef402ee7e0844d47";
export const url=new URL("../icons/devices/tablets-wearables/aod-watch/aod-watch-fill.svg?v=5800483ac88ae5f589b6f57401bd519e3fcddad9b5e4b6bc2db46b262a6d74e2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
