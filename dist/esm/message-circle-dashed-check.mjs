export const name="message-circle-dashed-check";
export const id="dl_c392182306ad4c84863b";
export const url=new URL("../icons/communication/chat-messages/message-circle-dashed-check/message-circle-dashed-check.svg?v=40a73ba8de484a416bb82ec8d91d889fe3861d4a9b6f1d107836d3555e1600dc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
