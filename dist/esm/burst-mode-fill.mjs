export const name="burst-mode-fill";
export const id="dl_19ba2db52f571930f0ce";
export const url=new URL("../icons/media/image-editing/burst-mode/burst-mode-fill.svg?v=78b596d574276215bea6fe0b77be742fecfa6d0483561ba70a3ffdf72bcce661",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
