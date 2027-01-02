export const name="wheat-fill";
export const id="dl_a080bf317f103bc48065";
export const url=new URL("../icons/nature/plants-trees/wheat/wheat-fill.svg?v=048a48c388e4a436778213047a1c1c7e2de3c07c4d887cb21b63a518b0d8bbd6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
