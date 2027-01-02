export const name="move-selection-down-fill";
export const id="dl_ccf3f90f05c92ed00db9";
export const url=new URL("../icons/arrows/move-resize/move-selection-down/move-selection-down-fill.svg?v=0e2502f56c70841337b4b21fe754ad9f0c28901f01e9ed0997175d3d088700d6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
