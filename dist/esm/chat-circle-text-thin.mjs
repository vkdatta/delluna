export const name="chat-circle-text-thin";
export const id="dl_0b4d9dbcee3a47e39a8a";
export const url=new URL("../icons/communication/chat-messages/chat-circle-text/chat-circle-text-thin.svg?v=4d2af9ee310e1f8a9ab8b9ccb423c0b18af1e12ff39e4ab3f0febd41e0882f6e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
