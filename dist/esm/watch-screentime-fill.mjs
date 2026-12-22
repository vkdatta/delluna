export const name="watch-screentime-fill";
export const id="dl_da9da879ed908468704a";
export const url=new URL("../icons/devices/tablets-wearables/watch-screentime/watch-screentime-fill.svg?v=507532f223a058c88fd16ff1bb8fc63fc06862c90937c673b6d1f7efc72ce9d7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
