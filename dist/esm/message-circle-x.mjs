export const name="message-circle-x";
export const id="dl_217be2ef63d44afd9413";
export const url=new URL("../icons/communication/chat-messages/message-circle-x/message-circle-x.svg?v=1815404e1e362fb831a7db95ebd70fd4ca8ab9d0fe61a83b95967b82615175ea",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
