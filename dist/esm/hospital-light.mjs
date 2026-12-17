export const name="hospital-light";
export const id="dl_a6dbfd03a2e64aa9a4ba";
export const url=new URL("../icons/maps-places/buildings/hospital/hospital-light.svg?v=0bb9a537dc9d79afaab2e49e1bbd41f262b6c658ca96e5d949eef7c19797902c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
