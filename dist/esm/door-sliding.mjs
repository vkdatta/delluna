export const name="door-sliding";
export const id="dl_bf207d271a46ebe21e3a";
export const url=new URL("../icons/smart-home/doors-windows-furniture/door-sliding/door-sliding.svg?v=7a39ce52dc805263666ae5f2e1b0e9eb32bcf0a52f6d181ec75298f6d36c9d81",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
