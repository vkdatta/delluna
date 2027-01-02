export const name="drag-handle";
export const id="dl_f65b1f37f2efa6f288e2";
export const url=new URL("../icons/arrows/move-resize/drag-handle/drag-handle.svg?v=a1c7b54de2d801c0bb8d112f2328700d1a86ffadb83c6e5ea7a64c0597fc75fc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
