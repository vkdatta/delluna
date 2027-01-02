export const name="thread-unread-fill";
export const id="dl_434d105e10039dcea50a";
export const url=new URL("../icons/communication/chat-messages/thread-unread/thread-unread-fill.svg?v=697366dc4f7021f1a3a4cd3495737787fa77277ef96317be03760b3a398faff3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
