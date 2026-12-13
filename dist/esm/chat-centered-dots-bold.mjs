export const name="chat-centered-dots-bold";
export const id="dl_19df8c866b4641338434";
export const url=new URL("../icons/communication/chat-messages/chat-centered-dots/chat-centered-dots-bold.svg?v=5085f5716bdc47b3f0d968053287a3335aa6001a6996775f3a5036881f05da01",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
