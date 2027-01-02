export const name="sports-bar";
export const id="dl_c5631475e167d2601918";
export const url=new URL("../icons/food-drink/drinks/sports-bar/sports-bar.svg?v=06bfa32c9e6b3b5e9864336192d31561811b8150bd6ba8edd707c78f7f300cde",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
