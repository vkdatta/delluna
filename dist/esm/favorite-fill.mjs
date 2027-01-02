export const name="favorite-fill";
export const id="dl_301bea36b083ca36b45d";
export const url=new URL("../icons/symbols/ratings-favorites/favorite/favorite-fill.svg?v=62f7d116972dfaef8a4296e610d72857424ffa27cd2514e97a0a5c6337b4752d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
