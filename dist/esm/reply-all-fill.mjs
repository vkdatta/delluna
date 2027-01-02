export const name="reply-all-fill";
export const id="dl_976da5fb5addcd470fa5";
export const url=new URL("../icons/communication/chat-messages/reply-all/reply-all-fill.svg?v=c4c95b175ab9463c5de673b6838ceac99864b33f7f25059b86b2810add24240c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
