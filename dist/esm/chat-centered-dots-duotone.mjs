export const name="chat-centered-dots-duotone";
export const id="dl_d6b735e5a1f849ac8bb8";
export const url=new URL("../icons/communication/chat-messages/chat-centered-dots/chat-centered-dots-duotone.svg?v=b08749849de0ce49e76ca76ad963c142d8824f039ad56b6a231807f8eacaab23",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
