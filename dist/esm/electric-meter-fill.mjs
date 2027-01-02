export const name="electric-meter-fill";
export const id="dl_ac7994eb4a86b84ef7ae";
export const url=new URL("../icons/tools-energy/power-electricity/electric-meter/electric-meter-fill.svg?v=c02ecd732af64972a58b704af2568b0869962420f0e65ce83274bc715363be5e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
