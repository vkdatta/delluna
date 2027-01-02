export const name="drag-pan";
export const id="dl_5582bf7f1eb619383c88";
export const url=new URL("../icons/arrows/move-resize/drag-pan/drag-pan.svg?v=c7e089079d2f10ab59e125991305cbfa7f5badf869d9bf6c24b56e923216f822",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
