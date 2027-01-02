export const name="seat-heat-left-fill";
export const id="dl_78ff31aca08a940c902b";
export const url=new URL("../icons/transport/cars-road/seat-heat-left/seat-heat-left-fill.svg?v=23693469a901249aaa14c9d989824d8d0a72195c8d2b86a1dbf1fccf762acfa9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
