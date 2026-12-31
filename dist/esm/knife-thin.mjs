export const name="knife-thin";
export const id="dl_c122f32cece24259a4d1";
export const url=new URL("../icons/food-drink/food/knife/knife-thin.svg?v=3127ca718b6f00d4d1f7019965cf3cb53ac7714e1f9ff1ef96e8a75421741f5d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
