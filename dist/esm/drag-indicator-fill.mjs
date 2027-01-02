export const name="drag-indicator-fill";
export const id="dl_bd7b547912238d9cd5dd";
export const url=new URL("../icons/arrows/move-resize/drag-indicator/drag-indicator-fill.svg?v=5371ca1428e8017d18e835d2b8804d536e77eb422befb5924dfb6e6cb3014e49",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
