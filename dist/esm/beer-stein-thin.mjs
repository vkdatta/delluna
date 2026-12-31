export const name="beer-stein-thin";
export const id="dl_807a3aa6de324fb19685";
export const url=new URL("../icons/food-drink/drinks/beer-stein/beer-stein-thin.svg?v=2f9a3802a5095c627a52a7d67e1d8ca3c4d70d6f536c90f8e4874bed72df2213",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
