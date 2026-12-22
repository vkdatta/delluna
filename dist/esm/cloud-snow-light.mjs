export const name="cloud-snow-light";
export const id="dl_699e1f422339447ca538";
export const url=new URL("../icons/nature/weather/cloud-snow/cloud-snow-light.svg?v=6f129e754dc9e79782e4ae5295e8e92e449da2c45959973fc4371721beb3b889",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
