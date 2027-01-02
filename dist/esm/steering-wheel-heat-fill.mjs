export const name="steering-wheel-heat-fill";
export const id="dl_9d785401e15c55052e58";
export const url=new URL("../icons/transport/cars-road/steering-wheel-heat/steering-wheel-heat-fill.svg?v=4adbdec5f510f054ac99481922c31d4f3417576e653b07ae98ecfe276a8e3d43",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
