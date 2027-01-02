export const name="push-pin-light";
export const id="dl_bb7ebaa762144e4e8b97";
export const url=new URL("../icons/maps-places/locations-pins/push-pin/push-pin-light.svg?v=2d97155d82bfd39f961279115a3ce1df37edc9edf06c835092c2cdf87129d9f7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
