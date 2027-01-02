export const name="filter-retrolux";
export const id="dl_c8e76ba4ad1e961325d2";
export const url=new URL("../icons/ui/search-filter-sort/filter-retrolux/filter-retrolux.svg?v=6112511f625c1cb1e5da7dae860af20019c3f9acaadaf540c0640e624c33a36c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
