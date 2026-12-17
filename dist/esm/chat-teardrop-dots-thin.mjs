export const name="chat-teardrop-dots-thin";
export const id="dl_2002a9bb3fa94956af29";
export const url=new URL("../icons/communication/chat-messages/chat-teardrop-dots/chat-teardrop-dots-thin.svg?v=308d6a977a07c944783122d8cbfe15b4f902b6b9352dc1e14c5375bc9966682c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
