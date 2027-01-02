export const name="humidity-high-fill";
export const id="dl_f5a41f7ee73a63ca794c";
export const url=new URL("../icons/smart-home/climate-hvac/humidity-high/humidity-high-fill.svg?v=00341c4eab5b3332ed7be0d92631a9175c9be8c06d82d52f0a5dd3ebb00f30f5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
