export const name="brunch-dining";
export const id="dl_4428f9d804e669366d19";
export const url=new URL("../icons/food-drink/food/brunch-dining/brunch-dining.svg?v=94d0d5ad6ec313921cfce0da86bb73b8c771db71ce7e8003cc2be7ad3654cda8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
