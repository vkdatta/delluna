export const name="home-work";
export const id="dl_2df8537eab00943a2f64";
export const url=new URL("../icons/maps-places/homes-houses/home-work/home-work.svg?v=62ded096e27d9069a18020bb4bdffe5af636bdaa05fa60cd1455ccda2fb079ce",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
