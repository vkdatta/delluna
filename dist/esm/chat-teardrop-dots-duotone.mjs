export const name="chat-teardrop-dots-duotone";
export const id="dl_1b15b97117184794b9c9";
export const url=new URL("../icons/communication/chat-messages/chat-teardrop-dots/chat-teardrop-dots-duotone.svg?v=35a2b81819554d9b2b431e0bb864c41ce21e09e5289e41f672ef915902e79e7c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
