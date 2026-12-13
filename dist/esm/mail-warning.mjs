export const name="mail-warning";
export const id="dl_a32e4f7580c34f989273";
export const url=new URL("../icons/communication/email/mail-warning/mail-warning.svg?v=5d60fbed0f4cf644b28c6a7097c8eea8f02cddd8b2a772960079b447fa956d41",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
