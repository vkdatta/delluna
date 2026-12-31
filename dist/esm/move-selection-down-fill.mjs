export const name="move-selection-down-fill";
export const id="dl_ccf3f90f05c92ed00db9";
export const url=new URL("../icons/arrows/move-resize/move-selection-down/move-selection-down-fill.svg?v=45881662ecc28a1f0f1a22aa72a7a8d40ad58005b8cd1c4f470f354cdab8daea",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
