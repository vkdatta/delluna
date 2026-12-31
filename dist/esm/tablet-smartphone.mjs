export const name="tablet-smartphone";
export const id="dl_deab320d1d8f4a4fb8c4";
export const url=new URL("../icons/devices/tablets-wearables/tablet-smartphone/tablet-smartphone.svg?v=fa97c77dbed6a6048175bd8f25e51c818336532617ffa770d5fce33706f135d3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
