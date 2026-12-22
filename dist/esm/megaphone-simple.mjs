export const name="megaphone-simple";
export const id="dl_a95ab245521345a482c4";
export const url=new URL("../icons/communication/chat-messages/megaphone-simple/megaphone-simple.svg?v=e5dc2371bfc2e92e094e28c8193db8cf031615b123a0d50a2ea7f6e9de2a747a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
