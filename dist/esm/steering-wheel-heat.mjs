export const name="steering-wheel-heat";
export const id="dl_ba3d92d70663041c8a46";
export const url=new URL("../icons/transport/cars-road/steering-wheel-heat/steering-wheel-heat.svg?v=d428b0b6d87b4f3f4193c24824fccc3e285d2f254f78b7b00fb92beb7b57a519",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
