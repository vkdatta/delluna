export const name="washoku";
export const id="dl_249003ac0df0f9f9f99b";
export const url=new URL("../icons/food-drink/food/washoku/washoku.svg?v=73d8b928733c8040db5396b0d387a13233701d3144e507390de1b4ccd812404e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
