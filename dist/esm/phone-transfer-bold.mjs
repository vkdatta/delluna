export const name="phone-transfer-bold";
export const id="dl_468b3f86b5d64031825e";
export const url=new URL("../icons/communication/calls-contacts/phone-transfer/phone-transfer-bold.svg?v=c8f7a6399fb850735d163933c44a41d0f851d94ae6678254a12f3985dd98e9e9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
