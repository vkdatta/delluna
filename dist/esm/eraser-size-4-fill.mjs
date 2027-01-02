export const name="eraser-size-4-fill";
export const id="dl_e06e3ac393029e8b7d89";
export const url=new URL("../icons/drawing-design/drawing-tools/eraser-size-4/eraser-size-4-fill.svg?v=697504008450992c848a26a91eb30e8f888f335499b506c4539389ce61e18045",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
