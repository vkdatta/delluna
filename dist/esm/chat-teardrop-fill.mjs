export const name="chat-teardrop-fill";
export const id="dl_d3285911fb114cdbb893";
export const url=new URL("../icons/communication/chat-messages/chat-teardrop/chat-teardrop-fill.svg?v=09a813c498f093e5b088db1a1398b048b7636c5578ef32e05bfd0015191afbdd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
