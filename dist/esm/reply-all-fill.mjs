export const name="reply-all-fill";
export const id="dl_976da5fb5addcd470fa5";
export const url=new URL("../icons/communication/chat-messages/reply-all/reply-all-fill.svg?v=49d67ef31901ce0bbed6e16bae1c2e8b0857c1a7d735e9d177d84e8cb3217f23",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
