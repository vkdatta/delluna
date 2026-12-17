export const name="square-dashed-top-solid";
export const id="dl_506e73030ea841718898";
export const url=new URL("../icons/shapes/basic-shapes/square-dashed-top-solid/square-dashed-top-solid.svg?v=c448fa9b42cbbb9be5a6e982066e063445c57d2d6732ee3ad4ae81d2529a4fcf",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
