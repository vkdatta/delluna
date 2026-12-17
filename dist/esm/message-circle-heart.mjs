export const name="message-circle-heart";
export const id="dl_3a6e94e4b72440059e66";
export const url=new URL("../icons/communication/chat-messages/message-circle-heart/message-circle-heart.svg?v=e233d1b3fc2f8cc8eabd273361f36385dfea24ac6466bd487572842fbfee5885",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
