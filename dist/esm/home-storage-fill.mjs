export const name="home-storage-fill";
export const id="dl_99304e793f9779f3d073";
export const url=new URL("../icons/maps-places/homes-houses/home-storage/home-storage-fill.svg?v=aed6d1f86d5a454d0f2fe6100c3bca43933e697c46f8f7f8a25a3f437c80e895",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
