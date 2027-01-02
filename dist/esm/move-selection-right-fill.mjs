export const name="move-selection-right-fill";
export const id="dl_ccd28fdf80dbd265e77d";
export const url=new URL("../icons/arrows/move-resize/move-selection-right/move-selection-right-fill.svg?v=c444aa5572ededefe79995a96513b9a91a24299df2533d71b31f18f5866b43ee",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
