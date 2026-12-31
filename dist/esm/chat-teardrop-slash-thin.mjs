export const name="chat-teardrop-slash-thin";
export const id="dl_1b19f2075dde4e37978f";
export const url=new URL("../icons/communication/chat-messages/chat-teardrop-slash/chat-teardrop-slash-thin.svg?v=9efbe1d2ea39332db17b3b0037f4b3cb7e0ea1d6800ebf5dc50eb55455877e89",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
