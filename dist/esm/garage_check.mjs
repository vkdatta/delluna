export const name="garage_check";
export const id="dl_88747b1b50c2fe4acf60";
export const url=new URL("../icons/smart-home/doors-windows-furniture/garage_check/garage_check.svg?v=ddf232381cc5085618717db0af80e0ae1d2d03e07fcb0eb574c4cc09271ac17f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
