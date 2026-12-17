export const name="domain_disabled-fill";
export const id="dl_ee262e388b1fb18129e0";
export const url=new URL("../icons/maps-places/buildings/domain_disabled/domain_disabled-fill.svg?v=6a788b2dd7674b63d8dad264be7b4f0249a44b8e5515b1864653c1e8b424c0c3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
