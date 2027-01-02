export const name="japanese-curry";
export const id="dl_370e350d35cbed573091";
export const url=new URL("../icons/food-drink/food/japanese-curry/japanese-curry.svg?v=9a40ea9b162bdf67dfd01cb325b136a9d69e245d5100b3c2cd6995b653cda7d2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
