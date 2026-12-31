export const name="ham";
export const id="dl_e3275304774f45cb8093";
export const url=new URL("../icons/food-drink/food/ham/ham.svg?v=ab8ca21aade3616e625d024279b5da42285520463806da17855366ee7f65baef",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
