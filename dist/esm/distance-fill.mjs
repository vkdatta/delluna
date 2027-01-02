export const name="distance-fill";
export const id="dl_8fd5b831f32eaef7993b";
export const url=new URL("../icons/health-medical/fitness-wellness/distance/distance-fill.svg?v=f77ea3f259ca886a5699dd2a25491948f00d61e3da7d7503cfd921acd2c13c69",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
