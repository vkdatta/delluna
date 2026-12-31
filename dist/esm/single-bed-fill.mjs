export const name="single-bed-fill";
export const id="dl_4beda8c62ae16679faf0";
export const url=new URL("../icons/smart-home/doors-windows-furniture/single-bed/single-bed-fill.svg?v=cc6902f08a277c19921dc811514b1936503a0900e1cecc77caf74dffaee378bc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
