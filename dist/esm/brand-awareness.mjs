export const name="brand-awareness";
export const id="dl_28bc2c3749f083c28324";
export const url=new URL("../icons/finance-commerce/advertising/brand-awareness/brand-awareness.svg?v=03006815aaa9380f5800834539ae9fcb25d410cd8aced1f2d0f3f254bc4a73ca",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
