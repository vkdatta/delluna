export const name="home-storage-gear";
export const id="dl_45da1b348f373e46fe05";
export const url=new URL("../icons/maps-places/homes-houses/home-storage-gear/home-storage-gear.svg?v=d7cefe6ee5bc6f3b51f4b3ccb84389cccfe0506375522a5453f642e21aeb5e4b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
