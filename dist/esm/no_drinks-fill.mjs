export const name="no_drinks-fill";
export const id="dl_14b5ea48989594382fff";
export const url=new URL("../icons/food-drink/drinks/no_drinks/no_drinks-fill.svg?v=a52aa8afc70b8ce2bad79f35440f9cc1406e19fbe745292d17e572799bcea5b9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
