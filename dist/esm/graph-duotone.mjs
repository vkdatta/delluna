export const name="graph-duotone";
export const id="dl_f4af0a548caa4c538df5";
export const url=new URL("../icons/data-charts/charts/graph/graph-duotone.svg?v=f6c4e19ef3076eaec1528363f7fbf09b23dba0b44387b6b5643cf7f4db110b5a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
