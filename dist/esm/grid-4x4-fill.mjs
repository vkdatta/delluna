export const name="grid-4x4-fill";
export const id="dl_20afe0eeb652fe702e7a";
export const url=new URL("../icons/text-editing/tables/grid-4x4/grid-4x4-fill.svg?v=bc4f1f7fd8f5d13a05b40a56372972fd5363e347f418a613cd8a05938505ecad",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
