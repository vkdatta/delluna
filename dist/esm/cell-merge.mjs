export const name="cell-merge";
export const id="dl_6b071272dc422d8317ef";
export const url=new URL("../icons/text-editing/tables/cell-merge/cell-merge.svg?v=a419af4dfcf306d69bb33eac91c6571d95e583e9cbafa41a55a1e575175a9e53",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
