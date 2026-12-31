export const name="carrot-thin";
export const id="dl_9477fae32bf74a948515";
export const url=new URL("../icons/food-drink/food/carrot/carrot-thin.svg?v=17ae06d05f5709b46934c5303f1c353fd04ef28dee73800a817280c3488c216a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
