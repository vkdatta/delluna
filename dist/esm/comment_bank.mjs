export const name="comment_bank";
export const id="dl_a5695c755cb054cf05b4";
export const url=new URL("../icons/communication/chat-messages/comment_bank/comment_bank.svg?v=82421c512eede36590945ae14921e1484c4eaf455679e5245e2565377489f57a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
