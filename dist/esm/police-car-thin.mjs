export const name="police-car-thin";
export const id="dl_601bdda79b7843d78a5f";
export const url=new URL("../icons/transport/cars-road/police-car/police-car-thin.svg?v=2012ebd41e923ed21b50af76d2411edc5bc3d1719324253d54779bf171678bda",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
