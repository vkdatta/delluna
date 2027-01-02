export const name="sports-bar-fill";
export const id="dl_bc765aaeab676027fcaa";
export const url=new URL("../icons/food-drink/drinks/sports-bar/sports-bar-fill.svg?v=20ac12f9bdc13672e4955c4a1eddb38f259ed2331f67b3f9a73ac6b2b4886964",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
