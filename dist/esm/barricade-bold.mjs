export const name="barricade-bold";
export const id="dl_9b4aea6410bc48daaf01";
export const url=new URL("../icons/transport/traffic-roads-fuel/barricade/barricade-bold.svg?v=9e36ebd3110eb1872494b72f8ee619a4ebc621f87d5f503927f388453f57476d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
