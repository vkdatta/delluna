export const name="chat-slash";
export const id="dl_b9af0bec718143229fc7";
export const url=new URL("../icons/communication/chat-messages/chat-slash/chat-slash.svg?v=32d82faaea7ceded4e013e35e9e1c49e1b13a579fc1919e0740a91b1d8213ae9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
