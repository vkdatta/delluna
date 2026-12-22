export const name="resize-window-fill";
export const id="dl_9bf5d4f8ea648a0ab695";
export const url=new URL("../icons/arrows/move-resize/resize-window/resize-window-fill.svg?v=c72342897d5259bece8244cf51c001f2cec6344467289486ce2f06ac7b761d24",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
