export const name="chat-teardrop-light";
export const id="dl_0e496c29d10c4a149d52";
export const url=new URL("../icons/communication/chat-messages/chat-teardrop/chat-teardrop-light.svg?v=8fa4cad1400f684396101811e46fe8a132b9fba3f6967dbd74a6f2d039a7bcc3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
