export const name="local-cafe-fill";
export const id="dl_cdef680e4b031f4fbf51";
export const url=new URL("../icons/food-drink/drinks/local-cafe/local-cafe-fill.svg?v=694fe54d468244647ac9beb33a32e9e43be57f0129a992d4146b375bf8511ef1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
