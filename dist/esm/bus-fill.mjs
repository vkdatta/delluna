export const name="bus-fill";
export const id="dl_19f334077c4041a68f52";
export const url=new URL("../icons/transport/cars-road/bus/bus-fill.svg?v=d36c30da3073ef26da10b246c8017e73ed0ed51e95e9e87a3bb1de8fb1db2247",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
