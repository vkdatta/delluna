export const name="wind-arrow-down";
export const id="dl_34144465a79d434c8a2b";
export const url=new URL("../icons/nature/weather/wind-arrow-down/wind-arrow-down.svg?v=855f90c5779f6d9cfe7a9d3209bcd327c9c1f6dec5053747886bf91d8be7594d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
