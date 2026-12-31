export const name="grid-on";
export const id="dl_04294191d011585cdd7d";
export const url=new URL("../icons/text-editing/tables/grid-on/grid-on.svg?v=2c06dec5f70b692bad5f0f9ece8270636befc1be2f6b7f9937e51dcd191e6a32",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
