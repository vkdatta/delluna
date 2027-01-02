export const name="quotes-fill";
export const id="dl_7b9f784f549e4c499669";
export const url=new URL("../icons/communication/chat-messages/quotes/quotes-fill.svg?v=f441827988f4444d76aa5f8ed4b6aa248b9858755a699f2db8e0dba75fd6ad20",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
