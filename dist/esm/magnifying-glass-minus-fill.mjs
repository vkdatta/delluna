export const name="magnifying-glass-minus-fill";
export const id="dl_54ecc7e3d02b4a89b143";
export const url=new URL("../icons/ui/search-filter-sort/magnifying-glass-minus/magnifying-glass-minus-fill.svg?v=ddb0adbc78d03f1d89cc375cf8e7071c307afdff7f8e411557cf3a5042d27240",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
