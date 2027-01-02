export const name="pipeline";
export const id="dl_1c9104c9776c4707b589";
export const url=new URL("../icons/development/code/pipeline/pipeline.svg?v=88c0801ce3139d177708a1c3be11657fee252f92c7c36eca605974199cdfac6f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
