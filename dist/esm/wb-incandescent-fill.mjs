export const name="wb-incandescent-fill";
export const id="dl_c85d95b2efb19f9f7cb8";
export const url=new URL("../icons/media/image-editing/wb-incandescent/wb-incandescent-fill.svg?v=ded23070db7f11d4af55818a622d9adf6f2bbf240c723ef6c3bdfbb4ce73d06d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
