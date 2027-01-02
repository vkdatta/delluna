export const name="brunch-dining-fill";
export const id="dl_ff8f3a29a68cf0d8df81";
export const url=new URL("../icons/food-drink/food/brunch-dining/brunch-dining-fill.svg?v=397a506256f2b1502e0fda488d623d7b9f0a4600675e1d7b82a0b3abcc8bff4d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
