export const name="chat-text-thin";
export const id="dl_14dc5c482ec94d849483";
export const url=new URL("../icons/communication/chat-messages/chat-text/chat-text-thin.svg?v=53196360c33323b5951dd8f94a740be11d3218d2773ce5ea50cfbe6202ca69f9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
