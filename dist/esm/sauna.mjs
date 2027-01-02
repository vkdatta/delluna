export const name="sauna";
export const id="dl_e121cbbf7d0ae46a69c1";
export const url=new URL("../icons/health-medical/fitness-wellness/sauna/sauna.svg?v=6d7f83c034c4ae83e6dd170ee546d96d862eb892ed05c19707f155b29d261d10",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
