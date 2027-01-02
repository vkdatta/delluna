export const name="forward-to-inbox";
export const id="dl_05834b903db960def5fd";
export const url=new URL("../icons/communication/email/forward-to-inbox/forward-to-inbox.svg?v=d6bb095b6a481e1f542f98ca043d822d1ca81f7a94383cd22ba03c2ea590fcfa",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
