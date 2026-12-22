export const name="mode-comment";
export const id="dl_eeb86544b01d7eff9cb4";
export const url=new URL("../icons/communication/chat-messages/mode-comment/mode-comment.svg?v=08ec24fb455bfd30322861e16ebaeada056dfc78349894f8c580178fe03df6e0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
