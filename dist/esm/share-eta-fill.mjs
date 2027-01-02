export const name="share-eta-fill";
export const id="dl_451eaeb429ac9ab8556e";
export const url=new URL("../icons/communication/sharing-links/share-eta/share-eta-fill.svg?v=f8826bfacf04cd455688268ba26cd9099477c24eaa3057513c6195623b2c2ec9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
