export const name="link-fill";
export const id="dl_c117d09a7a424b6698b7";
export const url=new URL("../icons/communication/sharing-links/link/link-fill.svg?v=4e8e152f54c627e0a7b2bebfbcf5cab5346ff3c0c95e52c6529c4a26a678c561",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
