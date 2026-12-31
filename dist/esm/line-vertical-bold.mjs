export const name="line-vertical-bold";
export const id="dl_38d0b4c959bf4ae4a88f";
export const url=new URL("../icons/shapes/lines-dots-patterns/line-vertical/line-vertical-bold.svg?v=65eec3eb34b175f1df6efeca7ef41a06a48f15ec24dec0dc2d51f415bd01d319",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
