export const name="conversation-fill";
export const id="dl_9824f38c5bdef6d1f39b";
export const url=new URL("../icons/communication/chat-messages/conversation/conversation-fill.svg?v=ec56deb24bc9f3e5f90ba4cc9acb0844d0d6a3d4b24fd6c56d878ad868186f66",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
