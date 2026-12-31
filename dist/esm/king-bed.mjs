export const name="king-bed";
export const id="dl_b36c2fa7374c41410724";
export const url=new URL("../icons/smart-home/doors-windows-furniture/king-bed/king-bed.svg?v=51e80c41bb56ce9479cb637edc3ad07ddbd26a0b93faefb7554104231e515da6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
