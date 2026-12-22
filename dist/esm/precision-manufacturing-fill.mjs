export const name="precision-manufacturing-fill";
export const id="dl_f8cb55e24456d7c0985f";
export const url=new URL("../icons/tools-energy/hand-tools/precision-manufacturing/precision-manufacturing-fill.svg?v=00b9144eac0d8e68edd1abba086cba10542f712c8991407ddf209102a2cdb09b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
