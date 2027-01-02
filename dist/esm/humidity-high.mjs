export const name="humidity-high";
export const id="dl_682cc43b80968e417d6d";
export const url=new URL("../icons/smart-home/climate-hvac/humidity-high/humidity-high.svg?v=7cb4a148031ef56f981d4c54119bb3da5c876769ff9884d2588d1cb478017984",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
