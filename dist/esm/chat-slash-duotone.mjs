export const name="chat-slash-duotone";
export const id="dl_0d6ba7be4624401ead6f";
export const url=new URL("../icons/communication/chat-messages/chat-slash/chat-slash-duotone.svg?v=a75892dc64c664e77b62710e0681fc2c0e028e44761c8fd2b8419e8b3fc824e0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
