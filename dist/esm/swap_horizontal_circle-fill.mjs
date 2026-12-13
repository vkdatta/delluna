export const name="swap_horizontal_circle-fill";
export const id="dl_e4744940a0ccd23c78d3";
export const url=new URL("../icons/arrows/swap-sync/swap_horizontal_circle/swap_horizontal_circle-fill.svg?v=b7cd677fab7b8c35503c43214b7c61af95cf99f6b0c9b14a7ac7b2cd8236e017",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
