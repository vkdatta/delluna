export const name="champagne-fill";
export const id="dl_870b64ad42254c22b0e5";
export const url=new URL("../icons/food-drink/drinks/champagne/champagne-fill.svg?v=aa82fd8874df3b839f293510b0d91fefb728483ef900eb60c51006fcb45725cf",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
