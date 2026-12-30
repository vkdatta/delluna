export const name="chevron-line-up-bold";
export const id="dl_3cf357de13bb425eb179";
export const url=new URL("../icons/delluna-chevrons-6-weights/chevron-line-up/chevron-line-up-bold.svg?v=8ffd770b0f6e17959a29e1548dc3462480933d3945977851d5259e5ae99d1cd8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
