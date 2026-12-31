export const name="chat-teardrop-slash-duotone";
export const id="dl_1f7fd345b81c4d2c96a1";
export const url=new URL("../icons/communication/chat-messages/chat-teardrop-slash/chat-teardrop-slash-duotone.svg?v=f9ac4e4de79f7a0284bb9c2eed4304321df786943925bd3685a9c7fb07e08414",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
