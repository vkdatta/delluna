export const name="border-bottom-fill";
export const id="dl_eeab401f790a16d36817";
export const url=new URL("../icons/text-editing/tables/border-bottom/border-bottom-fill.svg?v=c658f114bc4e95b7cb22ae13100a3ff68ba00bd774373c85ac4d0dfb1a51692f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
