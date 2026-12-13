export const name="japanese_curry";
export const id="dl_370e350d35cbed573091";
export const url=new URL("../icons/food-drink/food/japanese_curry/japanese_curry.svg?v=1dc1eb52b4821989395eb7921f73d1112276604806e4fb3d765dd01e109de01d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
