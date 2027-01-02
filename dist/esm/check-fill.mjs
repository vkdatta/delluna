export const name="check-fill";
export const id="dl_39aaeed34e8f87951c00";
export const url=new URL("../icons/files-storage/files/icons-svg/check/check-fill.svg?v=adf52c7e25801e66f18224af277a0443c2c2e54b16c06c23304517d24d087c09",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
