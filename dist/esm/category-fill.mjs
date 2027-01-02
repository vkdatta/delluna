export const name="category-fill";
export const id="dl_eb4b6dfce31e5f41ce59";
export const url=new URL("../icons/shapes/basic-shapes/category/category-fill.svg?v=0be86414235fde1d3a6072ca70718c535d83a6513b53177f9b6a0e714b8c7916",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
