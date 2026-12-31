export const name="hand-bones-fill";
export const id="dl_c45d68b7b560c29c511e";
export const url=new URL("../icons/people/hands-gestures/hand-bones/hand-bones-fill.svg?v=18e4244774356a9a32a4f9d51069937694a626736df2ad861abccb06e03433f0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
