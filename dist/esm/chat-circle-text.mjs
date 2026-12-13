export const name="chat-circle-text";
export const id="dl_2b098d4926b24f8b85c8";
export const url=new URL("../icons/communication/chat-messages/chat-circle-text/chat-circle-text.svg?v=782e66bd9b7f809fe8f955d5b41ae9ebffd4cbf59661688dbfd497bfea621f56",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
