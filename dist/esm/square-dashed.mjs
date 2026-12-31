export const name="square-dashed";
export const id="dl_24485bd7bee04f51a1f9";
export const url=new URL("../icons/shapes/basic-shapes/square-dashed/square-dashed.svg?v=23624d5e198f2606086d20b900e20732357ebf736d1e2ea11027f743b9a933be",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
