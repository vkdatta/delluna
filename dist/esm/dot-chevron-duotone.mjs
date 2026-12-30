export const name="dot-chevron-duotone";
export const id="dl_62282b5efa7043488464";
export const url=new URL("../icons/delluna-chevrons-6-weights/dot-chevron/dot-chevron-duotone.svg?v=251865e5f50eda8e01aea0042ac7347bd6ec6a2ed505362383942dae5160ff71",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
