export const name="message-circle-check";
export const id="dl_e665fa9c10e843c8a8bd";
export const url=new URL("../icons/communication/chat-messages/message-circle-check/message-circle-check.svg?v=cf9679b548b1fbe58795276c32fff401fe107c02c70fceb367f4d33f924e3261",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
