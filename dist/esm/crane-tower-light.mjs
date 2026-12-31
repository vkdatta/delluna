export const name="crane-tower-light";
export const id="dl_3953ed8e528543978047";
export const url=new URL("../icons/transport/cars-road/crane-tower/crane-tower-light.svg?v=6f9f2c0d0c611b3da40d4e631470c69926738a0e58585a179a1d83b054ec516d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
