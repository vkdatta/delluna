export const name="traffic-jam-fill";
export const id="dl_9221a1aa05fac17ad64a";
export const url=new URL("../icons/transport/traffic-roads-fuel/traffic-jam/traffic-jam-fill.svg?v=7d3ec22f207020c27700f97f8e9a454bdeb69745512b3858488318eb918e2b7a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
