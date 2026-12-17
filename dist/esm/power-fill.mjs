export const name="power-fill";
export const id="dl_1f33a422e6d6461583c4";
export const url=new URL("../icons/tools-energy/power-electricity/power/power-fill.svg?v=42ad4a90770ba84dba25b95b8295d9f287f69115037a5063c04fcfe4e3a3256e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
