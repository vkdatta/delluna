export const name="chat-centered-dots-light";
export const id="dl_c42a1ae87ce14289a70b";
export const url=new URL("../icons/communication/chat-messages/chat-centered-dots/chat-centered-dots-light.svg?v=6e5adfb6f7dcc462cf82203d846a952fe29f7fc6b78bc75730ea8aa5f0bfb2e5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
