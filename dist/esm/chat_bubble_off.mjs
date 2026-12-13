export const name="chat_bubble_off";
export const id="dl_f243a4910c27c67bf9fa";
export const url=new URL("../icons/communication/chat-messages/chat_bubble_off/chat_bubble_off.svg?v=5a06f01b51ff80afc055eb405c1334a36a92f317fc4c1807aaf6e16985552485",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
