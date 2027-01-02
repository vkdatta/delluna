export const name="preliminary-fill";
export const id="dl_31de34327a1388de9d76";
export const url=new URL("../icons/misc/other/preliminary/preliminary-fill.svg?v=1b059975457d9887d3a475256660360bb76e7eb10c25a95a37a81a801bf197cd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
