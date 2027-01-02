export const name="kayaking-fill";
export const id="dl_3e2c3db57e0abce8fd56";
export const url=new URL("../icons/leisure/sports/kayaking/kayaking-fill.svg?v=1ad3afc641314504298272396d584a65b9d0987ea5bf22386052f02cdf91383d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
