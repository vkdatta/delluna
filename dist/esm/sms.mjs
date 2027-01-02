export const name="sms";
export const id="dl_2bdbb7465fb0d782122e";
export const url=new URL("../icons/communication/chat-messages/sms/sms.svg?v=d3d275c3cf96468bd092e0fb73c7c1b9d693e157c441b8dcd7ae59a9d3322811",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
