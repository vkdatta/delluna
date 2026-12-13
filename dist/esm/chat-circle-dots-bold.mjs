export const name="chat-circle-dots-bold";
export const id="dl_379a2be8fc6e4a1881de";
export const url=new URL("../icons/communication/chat-messages/chat-circle-dots/chat-circle-dots-bold.svg?v=2b6c5597288b442f267ef418c4a29dea8b1a9fba7a386e02ab380ce058a1d6e0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
