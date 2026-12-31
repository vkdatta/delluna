export const name="pentagram-duotone";
export const id="dl_ce6e788289a649b6af12";
export const url=new URL("../icons/symbols/religion-culture/pentagram/pentagram-duotone.svg?v=66efb20d5e896c4a4c24a8d3d1ec0834cb7bfaacfcd871369e2ecc19f2676e8a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
