export const name="trademark-registered";
export const id="dl_fdfe25dca7fb57ce4a4e";
export const url=new URL("../icons/symbols/flags-signs/trademark-registered/trademark-registered.svg?v=31167b279cf016a551aa1e6fb980139e96f68404f83968f0c1fc882fb84bbe7a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
