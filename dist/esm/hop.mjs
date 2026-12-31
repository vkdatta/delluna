export const name="hop";
export const id="dl_0cd3b26af4da4fb3a5bd";
export const url=new URL("../icons/food-drink/drinks/hop/hop.svg?v=00efabe1e8295872717124af38bab663ad4f154128129164d09eb1e3e949b574",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
