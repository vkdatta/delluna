export const name="car-duotone";
export const id="dl_ae228c306f7a4bc295e4";
export const url=new URL("../icons/transport/cars-road/car/car-duotone.svg?v=e479dc66d99f4f4b2b478250212237a0bbc46b6d693ff58c6da3072b37d33307",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
