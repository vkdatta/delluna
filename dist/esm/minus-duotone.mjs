export const name="minus-duotone";
export const id="dl_dd399fb72ee84a7aa32a";
export const url=new URL("../icons/math/operators/minus/minus-duotone.svg?v=e375c2cdd56a4e216d229023d46a4681b126e3c6112fd49f3ed8d49ca5b2fc2b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
