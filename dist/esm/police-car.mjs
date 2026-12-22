export const name="police-car";
export const id="dl_7494d3e6db1742b3ae9c";
export const url=new URL("../icons/transport/cars-road/police-car/police-car.svg?v=c7ec8d8a999c9576e214578bdffd2e212c2f91f9fea04721a2969dd5564109c9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
