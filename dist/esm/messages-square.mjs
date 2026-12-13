export const name="messages-square";
export const id="dl_8927e2ff46ca41dd925d";
export const url=new URL("../icons/communication/chat-messages/messages-square/messages-square.svg?v=671eab5213e11c4307bf42244c464c57bc815e3f77c3087f2bc2e7433724a152",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
