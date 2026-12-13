export const name="chat-circle-text-duotone";
export const id="dl_1cd4cdaef9944c5ba21e";
export const url=new URL("../icons/communication/chat-messages/chat-circle-text/chat-circle-text-duotone.svg?v=af780c6315531363c568d9d74c6cecbab33454fec1d70d298ad5995b18da1f10",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
