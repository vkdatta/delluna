export const name="chat-circle-bold";
export const id="dl_cec50afca4b343288841";
export const url=new URL("../icons/communication/chat-messages/chat-circle/chat-circle-bold.svg?v=375e207246b7b9ce782b26621d829dbb70a7cf2822e890921e7ed80b859aa894",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
