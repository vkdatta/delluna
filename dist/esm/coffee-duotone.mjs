export const name="coffee-duotone";
export const id="dl_83c042150f5340aebd88";
export const url=new URL("../icons/food-drink/drinks/coffee/coffee-duotone.svg?v=f8285e75660c4ed9830ed42416bf3a839cb52c30a3bf2f19ba303e9ed6fb05a1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
