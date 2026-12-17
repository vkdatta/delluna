export const name="house-line";
export const id="dl_266028ac09ba4737bedd";
export const url=new URL("../icons/maps-places/homes-houses/house-line/house-line.svg?v=5fc13c768e88725c7075dedc9c7e5df1a7d2c1aa603ffa071f36cbeec09656e5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
