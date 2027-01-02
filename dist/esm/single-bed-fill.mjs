export const name="single-bed-fill";
export const id="dl_4beda8c62ae16679faf0";
export const url=new URL("../icons/smart-home/doors-windows-furniture/single-bed/single-bed-fill.svg?v=6851ddd20b276a6f1f01319a054e95db9d7795958f5de472205cd6c7c0fb7da5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
