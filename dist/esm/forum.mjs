export const name="forum";
export const id="dl_2847cb3628786de96129";
export const url=new URL("../icons/communication/chat-messages/forum/forum.svg?v=856665e1f0b499625406897c55b202e4aea096fa8bbb73b37114741c11100f30",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
