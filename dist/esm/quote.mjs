export const name="quote";
export const id="dl_6847b565bbfe4df89937";
export const url=new URL("../icons/communication/chat-messages/quote/quote.svg?v=3508e0cdff23b046cda6c31910a92b220cb15859bb1d0be7b53194d74e1ccc3e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
