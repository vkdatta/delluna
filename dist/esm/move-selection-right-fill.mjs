export const name="move-selection-right-fill";
export const id="dl_ccd28fdf80dbd265e77d";
export const url=new URL("../icons/arrows/move-resize/move-selection-right/move-selection-right-fill.svg?v=51e1011b221700e960f2def58883aafadd306803d0166b89a24039153d6d9d9a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
