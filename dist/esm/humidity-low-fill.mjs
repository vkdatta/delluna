export const name="humidity-low-fill";
export const id="dl_71d5f174bc7ffb3c5f28";
export const url=new URL("../icons/smart-home/climate-hvac/humidity-low/humidity-low-fill.svg?v=33b9f542ddb96c16737db9050fa9477dc878c09a933d329c6087774f1da531bd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
