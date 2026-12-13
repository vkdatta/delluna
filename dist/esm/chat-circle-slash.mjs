export const name="chat-circle-slash";
export const id="dl_aa3d5679c56b4c8ba6f5";
export const url=new URL("../icons/communication/chat-messages/chat-circle-slash/chat-circle-slash.svg?v=43eb1b9ae6fffab62a72ecfaafc8ca6d6cdf02e799781f3fed6948894f49f397",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
