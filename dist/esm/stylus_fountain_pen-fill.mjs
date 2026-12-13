export const name="stylus_fountain_pen-fill";
export const id="dl_125ea18dbb08866aa46c";
export const url=new URL("../icons/drawing-design/drawing-tools/stylus_fountain_pen/stylus_fountain_pen-fill.svg?v=da63a647ae7cf78f22ed643e68b773048c9fc08bf9b0f39fa551b1ba009ec6e4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
