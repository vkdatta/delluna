export const name="ruler-dimension-line";
export const id="dl_86971cc4061c430780a9";
export const url=new URL("../icons/tools-energy/hand-tools/ruler-dimension-line/ruler-dimension-line.svg?v=e27bae3ec952ddb88f7e0a6a3447b51573aff3a7be8285f82441de3215c1edcd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
