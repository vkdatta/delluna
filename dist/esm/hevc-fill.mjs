export const name="hevc-fill";
export const id="dl_4f1f99457d4335a6aade";
export const url=new URL("../icons/development/code/hevc/hevc-fill.svg?v=30034eb0eef5ce517bab594617f9b1bdb826dd01a2d8c45face8eb11f3fcb313",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
