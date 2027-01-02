export const name="gite-fill";
export const id="dl_d5ffedab19244c19fe78";
export const url=new URL("../icons/maps-places/buildings/gite/gite-fill.svg?v=b6c64954f705f172ac6fe69ccde016ef2ebea7d259ab3d1aa0a81e9eed6d9292",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
