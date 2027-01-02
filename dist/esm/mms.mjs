export const name="mms";
export const id="dl_332f42cb69b4a1b2a495";
export const url=new URL("../icons/communication/chat-messages/mms/mms.svg?v=5307a0ef437d3ea20fdba786f917d450bae8ea4401161847ca7a5592ccb2adca",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
