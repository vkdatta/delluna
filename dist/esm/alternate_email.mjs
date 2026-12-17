export const name="alternate_email";
export const id="dl_a12548ec2186b8f24161";
export const url=new URL("../icons/communication/email/alternate_email/alternate_email.svg?v=7a25e17095ffc5d0e672b66298cd09c083d12711617bff709e57e17dd96dbad3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
