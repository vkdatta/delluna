export const name="communication";
export const id="dl_25ea3007ff113f0f4842";
export const url=new URL("../icons/communication/chat-messages/communication/communication.svg?v=cf9c6db69d6cb8158ca81f7d28a6c2af5bee04610e99b7c28081a8ec45092b19",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
