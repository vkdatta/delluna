export const name="phone-transfer-duotone";
export const id="dl_9f2552c20df1416fb9a1";
export const url=new URL("../icons/communication/calls-contacts/phone-transfer/phone-transfer-duotone.svg?v=14baa3a4de7d4ca752e0ee2cd2ac0af15237f22d7fdbe074ca3258ef9ed79f3f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
