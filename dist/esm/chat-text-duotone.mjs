export const name="chat-text-duotone";
export const id="dl_939dba10376c4e20a0fc";
export const url=new URL("../icons/communication/chat-messages/chat-text/chat-text-duotone.svg?v=f84ad7bc571555c94dd89282b34e1174ee4d58a2c3246ba84f85ef7023204c6e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
