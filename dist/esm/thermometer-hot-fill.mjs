export const name="thermometer-hot-fill";
export const id="dl_3779822a0644861a42c7";
export const url=new URL("../icons/nature/weather/thermometer-hot/thermometer-hot-fill.svg?v=ee14ec86d440630414039b2c70200a66b4263a578baa89c76112215acce81ac7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
