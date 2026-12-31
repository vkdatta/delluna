export const name="glass-cup";
export const id="dl_15d984c301727051d2b2";
export const url=new URL("../icons/food-drink/drinks/glass-cup/glass-cup.svg?v=cb468e45b923ae24b19682cfcb07d1c072bd1171c46a839189d38624c96a1a5f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
