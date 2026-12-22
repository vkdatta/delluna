export const name="private-connectivity-fill";
export const id="dl_b6f42a189ec80ee6f0aa";
export const url=new URL("../icons/mobile/connectivity/private-connectivity/private-connectivity-fill.svg?v=796a810683368ccdb615eedf157021880dfe9234a7d148e3105edde6f829846a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
