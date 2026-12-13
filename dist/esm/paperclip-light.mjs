export const name="paperclip-light";
export const id="dl_96cea20b1a5c4bc3b340";
export const url=new URL("../icons/communication/sharing-links/paperclip/paperclip-light.svg?v=e3ed3c96e8e75a641ecf6d97b6a2bcc0cd56ae67ac373425186d6e8b2c87c578",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
