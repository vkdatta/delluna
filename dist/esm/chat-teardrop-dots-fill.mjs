export const name="chat-teardrop-dots-fill";
export const id="dl_66a7a7f7a7c344119b0b";
export const url=new URL("../icons/communication/chat-messages/chat-teardrop-dots/chat-teardrop-dots-fill.svg?v=7c88e979a14f38378f3e666047ca1a2a762c46b3be7331fa54f63506af1f9250",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
