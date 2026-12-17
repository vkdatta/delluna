export const name="arrows-in-line-vertical-fill";
export const id="dl_c9824a15cbf34b66a91b";
export const url=new URL("../icons/arrows/swap-sync/arrows-in-line-vertical/arrows-in-line-vertical-fill.svg?v=19d9501e5e67d2e930e2e61d7e33114cebc35a77d40ed60666b664f2a4001631",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
