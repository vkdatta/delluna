export const name="chat-centered-text-thin";
export const id="dl_6a0508a058a840aa9425";
export const url=new URL("../icons/communication/chat-messages/chat-centered-text/chat-centered-text-thin.svg?v=f6736a760f7c883c8c43172cd1f57be28668eb34df58af6d0c447325b38aafa5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
