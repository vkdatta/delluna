export const name="chat-centered-dots-fill";
export const id="dl_f2e1251915f5469e98ed";
export const url=new URL("../icons/communication/chat-messages/chat-centered-dots/chat-centered-dots-fill.svg?v=a7d87ae81e07318dc2d929999bfb2fb18e5f83919c0fa3d2c58f4c078c189b67",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
