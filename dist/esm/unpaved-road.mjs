export const name="unpaved-road";
export const id="dl_78ef44cc2ef763f543ad";
export const url=new URL("../icons/transport/traffic-roads-fuel/unpaved-road/unpaved-road.svg?v=336d5c254fc400feeb3bd01d47aaf843157d8dc1e999a8b54b4d6f0331eef008",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
