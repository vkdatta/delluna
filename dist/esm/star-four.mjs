export const name="star-four";
export const id="dl_92f835887c58649a9dff";
export const url=new URL("../icons/symbols/ratings-favorites/star-four/star-four.svg?v=877f1c373b81f3eae0909031d73f7a10dfb47f459e3b13f773cf8f5e19c670cd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
