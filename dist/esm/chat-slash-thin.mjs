export const name="chat-slash-thin";
export const id="dl_cea7b2fbffe543caa4e2";
export const url=new URL("../icons/communication/chat-messages/chat-slash/chat-slash-thin.svg?v=1cfd4e20a95a48625d3777f08e743f724704958acabeaeec394348e5cf04c786",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
