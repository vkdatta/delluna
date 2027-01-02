export const name="moving-beds-fill";
export const id="dl_4141c9d023b79e5d1d73";
export const url=new URL("../icons/smart-home/doors-windows-furniture/moving-beds/moving-beds-fill.svg?v=e021578890fc5f1010ed4b266c0d5d879e46fe9b5b7e82bf91de057f0f1cef91",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
