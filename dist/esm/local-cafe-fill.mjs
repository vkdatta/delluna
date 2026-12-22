export const name="local-cafe-fill";
export const id="dl_cdef680e4b031f4fbf51";
export const url=new URL("../icons/food-drink/drinks/local-cafe/local-cafe-fill.svg?v=ba7045e55497409f7c0a6a41d4e64f27166d51b371762384a2226e850cf2a980",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
