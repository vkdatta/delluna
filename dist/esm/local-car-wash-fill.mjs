export const name="local-car-wash-fill";
export const id="dl_53d071f780c8a38f0170";
export const url=new URL("../icons/transport/cars-road/local-car-wash/local-car-wash-fill.svg?v=fec9ee60a7ef4bb536e749ec770f4f180436235cb61738681a91cc4e5af73230",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
