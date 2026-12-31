export const name="sunglasses";
export const id="dl_a7419ac6f1f6d8598a2e";
export const url=new URL("../icons/leisure/fashion/sunglasses/sunglasses.svg?v=d1bc3d71bfe104b134620d62d6085b56ab2935c6d44858fba362500d46310c99",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
