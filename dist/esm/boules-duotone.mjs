export const name="boules-duotone";
export const id="dl_0f78a3477ca149dfaad3";
export const url=new URL("../icons/leisure/sports/boules/boules-duotone.svg?v=8000468d862a79108d9a9d3337d1e47561ea8d6a2b7246d0f91585f43d790980",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
