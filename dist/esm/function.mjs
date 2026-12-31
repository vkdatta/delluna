export const name="function";
export const id="dl_a61959f1cf4c4dae89c0";
export const url=new URL("../icons/math/operators/function/function.svg?v=42ef321e8776de0a5ec3464aa66b0759708292b940b96d4b4fb70bfcc301f5ce",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
