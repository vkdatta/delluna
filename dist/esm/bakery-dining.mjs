export const name="bakery-dining";
export const id="dl_f5bbcab2245691f36caf";
export const url=new URL("../icons/food-drink/food/bakery-dining/bakery-dining.svg?v=6b28d79d699606d9ec1f120af50665c154003909dc1bc4735de01d85391eacd2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
