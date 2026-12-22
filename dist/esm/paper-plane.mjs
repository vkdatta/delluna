export const name="paper-plane";
export const id="dl_61d24c265d784eaaad92";
export const url=new URL("../icons/communication/sharing-links/paper-plane/paper-plane.svg?v=e78237442e5f8a263e899168ef14f12b7cfca5d16f801a8303df12e1f2f055fc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
