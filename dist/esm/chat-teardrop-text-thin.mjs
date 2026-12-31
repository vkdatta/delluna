export const name="chat-teardrop-text-thin";
export const id="dl_559636b4f53446a68340";
export const url=new URL("../icons/communication/chat-messages/chat-teardrop-text/chat-teardrop-text-thin.svg?v=06c3b7ab7c1fdc32708ed88246f4d385fc6a7590b81cdabb2e7b57af38f766f2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
