export const name="barricade-fill";
export const id="dl_890e4b39cac04864acc4";
export const url=new URL("../icons/transport/traffic-roads-fuel/barricade/barricade-fill.svg?v=68f86d4a0684b1df9cce9c41f299f2ac208cad68965d6a73a5fd8ab04179672d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
