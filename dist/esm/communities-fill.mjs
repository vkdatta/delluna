export const name="communities-fill";
export const id="dl_8703d8157de2de17b5a3";
export const url=new URL("../icons/communication/chat-messages/communities/communities-fill.svg?v=9eff49f3294ead784622846de2570ba45cef5122ac2d86b0eb752c6ab6457584",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
