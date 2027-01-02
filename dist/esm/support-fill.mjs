export const name="support-fill";
export const id="dl_e0308d402751abaa77c5";
export const url=new URL("../icons/communication/chat-messages/support/support-fill.svg?v=9b95ade09d43992ae6558c369ea6bf5f17bd5999370f679d0158707d07309798",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
