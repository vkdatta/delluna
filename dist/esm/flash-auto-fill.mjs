export const name="flash-auto-fill";
export const id="dl_5f065584b74efadd2a63";
export const url=new URL("../icons/media/image-editing/flash-auto/flash-auto-fill.svg?v=5345564dba37f192da6b751d301a16bcb170821186645b5bfc4cd9c177d9b815",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
