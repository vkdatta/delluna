export const name="shield-ellipsis";
export const id="dl_d231de1c72144b558a44";
export const url=new URL("../icons/security/shields-protection/shield-ellipsis/shield-ellipsis.svg?v=161d18f286f195fe0396d4b73655929cd363a26ef2c4f74086461b291f68c3f6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
