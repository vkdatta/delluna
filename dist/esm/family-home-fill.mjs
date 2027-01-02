export const name="family-home-fill";
export const id="dl_0601c0ab90477aa0bd6f";
export const url=new URL("../icons/people/groups-community/family-home/family-home-fill.svg?v=12e3397d725176223c7f76e4822212f5b9a20bb2a9801696619358144f73353a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
