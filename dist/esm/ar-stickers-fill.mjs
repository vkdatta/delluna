export const name="ar-stickers-fill";
export const id="dl_44b40d6c3f7ffab7ddd2";
export const url=new URL("../icons/devices/tablets-wearables/ar-stickers/ar-stickers-fill.svg?v=fef9d09745c1b489f4dddf7ef851dc93d35e13613fe4496163270dc8e0990b39",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
