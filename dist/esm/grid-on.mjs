export const name="grid-on";
export const id="dl_04294191d011585cdd7d";
export const url=new URL("../icons/text-editing/tables/grid-on/grid-on.svg?v=1092d4173d199a2cc2702bd94c9b286c29930bca4144284f5d2049acb103b254",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
