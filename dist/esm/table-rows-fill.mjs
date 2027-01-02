export const name="table-rows-fill";
export const id="dl_deac383273686f81c048";
export const url=new URL("../icons/text-editing/tables/table-rows/table-rows-fill.svg?v=ed3a5a3e7fcfa6b12547a86ce608dab66c6a540e56bce39bd1edf045e23ed26e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
