export const name="unpaved-road-fill";
export const id="dl_29868850606dd5148b6b";
export const url=new URL("../icons/transport/traffic-roads-fuel/unpaved-road/unpaved-road-fill.svg?v=5915d5b868c1094f415876a3cfa68edf2e194037e026a7b2d7a33e04375f6639",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
