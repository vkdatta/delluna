export const name="sticker-add-fill";
export const id="dl_100226f91e280db9d07f";
export const url=new URL("../icons/math/operators/sticker-add/sticker-add-fill.svg?v=21609aa7327e0ece8dcfbc4d04cef801d4affa36bbcbe729bfb8362915aba521",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
