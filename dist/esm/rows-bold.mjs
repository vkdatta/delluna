export const name="rows-bold";
export const id="dl_604e3cd7634943cfab7e";
export const url=new URL("../icons/text-editing/tables/rows/rows-bold.svg?v=008c0bdc2d08615a91a1c081dd3c22d5e4ac0352c7b9b7bf39ad3eff99f42be9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
