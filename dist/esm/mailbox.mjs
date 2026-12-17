export const name="mailbox";
export const id="dl_ae31730e768446a9985f";
export const url=new URL("../icons/communication/email/mailbox/mailbox.svg?v=ced923322ad8b4839a658fd46b348c7af9460aecca6f36482388bcf7c08b95fa",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
