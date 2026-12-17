export const name="selection-plus-bold";
export const id="dl_c42c315e76712e9b012c";
export const url=new URL("../icons/ui/selection-controls/selection-plus/selection-plus-bold.svg?v=6687fd9011ceaa673731072e8c4c6b7a5ca65800c114e81589b88e4315a8f546",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
