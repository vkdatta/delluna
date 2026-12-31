export const name="quotes-duotone";
export const id="dl_4cc977fa712f42508a2a";
export const url=new URL("../icons/communication/chat-messages/quotes/quotes-duotone.svg?v=e8a6b1fe1264c19c614c443871723b822d79a8d8a3af9438b1d4b0a260429380",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
