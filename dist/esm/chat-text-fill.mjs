export const name="chat-text-fill";
export const id="dl_5d96d2ca82df4e288332";
export const url=new URL("../icons/communication/chat-messages/chat-text/chat-text-fill.svg?v=2e9cb92dc66e3998a3bbf07faf687774b52a98c37eb70cfe331a0d431c5de13f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
