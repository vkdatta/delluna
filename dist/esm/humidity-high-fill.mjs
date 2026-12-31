export const name="humidity-high-fill";
export const id="dl_f5a41f7ee73a63ca794c";
export const url=new URL("../icons/smart-home/climate-hvac/humidity-high/humidity-high-fill.svg?v=0a79f5d7e2893322d8e0e75ac186527297c86f2c55dcee360d1387c8da2d3136",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
