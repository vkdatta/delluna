export const name="popcorn-fill";
export const id="dl_9742603734874b2aa762";
export const url=new URL("../icons/food-drink/food/popcorn/popcorn-fill.svg?v=503d9bbe966999120b93061c2ef9e785941d230d6a45e6f02c76a15880ebfcee",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
