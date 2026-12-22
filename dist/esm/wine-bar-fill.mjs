export const name="wine-bar-fill";
export const id="dl_3acf698e5002e6a3b9ad";
export const url=new URL("../icons/food-drink/drinks/wine-bar/wine-bar-fill.svg?v=98b9bb3d0aadda43f432c6550e5f3c30ca786eeb6fa6a9c50f3ae6f18154e2d4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
