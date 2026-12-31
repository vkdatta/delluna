export const name="coffee-fill";
export const id="dl_075dfeeebe5541c792d2";
export const url=new URL("../icons/food-drink/drinks/coffee/coffee-fill.svg?v=6ce4e8690b466b14ecd1b1b51dd38b4e4ec12e5ce0b9d244f0038b6570c2fa94",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
