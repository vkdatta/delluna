export const name="compass-rose-bold";
export const id="dl_e1f8e451a4bf4e3f9677";
export const url=new URL("../icons/maps-places/navigation-compass/compass-rose/compass-rose-bold.svg?v=e2cf97f471a363fb1dbb8a904f08b899926ac1e5bf396771f601ccfa1221cd5a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
