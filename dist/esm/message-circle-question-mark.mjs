export const name="message-circle-question-mark";
export const id="dl_76569506bec64ab7960f";
export const url=new URL("../icons/communication/chat-messages/message-circle-question-mark/message-circle-question-mark.svg?v=3604c42f4c2b5f687735a9c131a0a1dd6debe9b588fbecb3e728637962d0496a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
