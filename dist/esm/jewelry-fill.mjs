export const name="jewelry-fill";
export const id="dl_483eb8b27ed00162d284";
export const url=new URL("../icons/leisure/fashion/jewelry/jewelry-fill.svg?v=f8ebbc2161a31c80cff29b62fec511f202d25ea47f07c6c4dd0488f71642549d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
