export const name="outgoing-mail-fill";
export const id="dl_e5c977b4e534244a788d";
export const url=new URL("../icons/communication/email/outgoing-mail/outgoing-mail-fill.svg?v=c1af23d00bf533185cc0cd4db8cada94c1754ac8e0e239e83d2618d041898b0c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
