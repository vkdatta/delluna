export const name="forum-fill";
export const id="dl_94e0f8b6d2a27095b51c";
export const url=new URL("../icons/communication/chat-messages/forum/forum-fill.svg?v=f62790db801669cc3145a4205bd9c999ee8c08fd29b1191b07abb7308e9b05fb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
