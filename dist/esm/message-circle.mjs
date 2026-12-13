export const name="message-circle";
export const id="dl_690a9ea7380c4e7d8614";
export const url=new URL("../icons/communication/chat-messages/message-circle/message-circle.svg?v=7be22b6ce7b1cddf3a76ed31fe821363a7d65f199c93435190d6327b64ed2c82",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
