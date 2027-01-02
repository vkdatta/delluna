export const name="quotes-bold";
export const id="dl_7d6890f21c2d475b84ff";
export const url=new URL("../icons/communication/chat-messages/quotes/quotes-bold.svg?v=3a7005c35862a14005a9abc79b391b3750fc4977f66a420094fe9ea46f28fe94",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
