export const name="move-fill";
export const id="dl_1572ec12993b2fab7c9f";
export const url=new URL("../icons/arrows/move-resize/move/move-fill.svg?v=32bd694fd0e8aba2450e75f04e90a65014ba4509315883f2ddabdc523320af50",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
