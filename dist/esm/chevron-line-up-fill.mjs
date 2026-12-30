export const name="chevron-line-up-fill";
export const id="dl_14848388fa7e493c87eb";
export const url=new URL("../icons/delluna-chevrons-6-weights/chevron-line-up/chevron-line-up-fill.svg?v=305ad67c4d46147a50bb33eb4ffe8b62fd8530ee56f5c3d5d0f405923c7d1072",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
