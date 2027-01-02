export const name="sort-by-alpha-fill";
export const id="dl_e96d712508a1fa30a02f";
export const url=new URL("../icons/ui/search-filter-sort/sort-by-alpha/sort-by-alpha-fill.svg?v=06b61f3dce5f01efb9ff97069ce3be6b4d35bbf9b9f2b8d672e323e099570e44",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
