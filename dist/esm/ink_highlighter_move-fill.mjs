export const name="ink_highlighter_move-fill";
export const id="dl_cd63f01334b1258e54b2";
export const url=new URL("../icons/drawing-design/drawing-tools/ink_highlighter_move/ink_highlighter_move-fill.svg?v=e6e0ed2c1e444c98353c197b8280a8db2f57df947a61fb1b7019e32999ae20be",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
