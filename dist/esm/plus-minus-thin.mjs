export const name="plus-minus-thin";
export const id="dl_405ea47e876d461cb7b0";
export const url=new URL("../icons/math/operators/plus-minus/plus-minus-thin.svg?v=6e2f8ca4602219b30d9647470139bd7873c26677d717e87072e15377f01d76e9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
