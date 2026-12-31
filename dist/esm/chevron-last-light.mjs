export const name="chevron-last-light";
export const id="dl_2810ee51177f4568bb67";
export const url=new URL("../icons/delluna-arrows-chevrons/chevron-last/chevron-last-light.svg?v=fb983062c1f26b6c30dc9535f94aba75a8251e8c9e977408dc8474da9207c972",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
