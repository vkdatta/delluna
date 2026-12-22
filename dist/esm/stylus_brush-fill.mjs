export const name="stylus_brush-fill";
export const id="dl_84d4f413a7aca81e110b";
export const url=new URL("../icons/drawing-design/drawing-tools/stylus_brush/stylus_brush-fill.svg?v=0d8ffb158e64fffb314601ac28ef86a70a85edb2cf23b30fb439183ee829edd9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
