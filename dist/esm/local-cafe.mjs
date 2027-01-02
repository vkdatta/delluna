export const name="local-cafe";
export const id="dl_1cd299a5be9e17018653";
export const url=new URL("../icons/food-drink/drinks/local-cafe/local-cafe.svg?v=f39fa48b5450d4b1a683eee8d044611c25bb1016bfbe80edc023cc8da160e07a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
