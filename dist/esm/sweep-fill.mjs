export const name="sweep-fill";
export const id="dl_add72625ecf44eaf6d6a";
export const url=new URL("../icons/drawing-design/color-effects/sweep/sweep-fill.svg?v=0d8ca3d6c0c9a0381b644b630fe47e9bc8009abf4e2ba0f19ec5623e9ee586d2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
