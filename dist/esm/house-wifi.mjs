export const name="house-wifi";
export const id="dl_4d1f708ec83547e1aa6a";
export const url=new URL("../icons/maps-places/homes-houses/house-wifi/house-wifi.svg?v=f1aac97d4d77905f0ac9221a6101a2ad2642c5bc980490d7181e50e5fdc5ed95",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
