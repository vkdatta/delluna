export const name="category";
export const id="dl_844a1a37c87331208b82";
export const url=new URL("../icons/shapes/basic-shapes/category/category.svg?v=494bccba8f53a48ee0b5231c66102fb9eda68301f2fa513f800180f3f1419911",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
