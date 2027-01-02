export const name="contact-phone-fill";
export const id="dl_10a2402fc35909e31455";
export const url=new URL("../icons/communication/calls-contacts/contact-phone/contact-phone-fill.svg?v=d10dc8137f969e0aa8597794cce96e9cd96e7d66a52b13d7c139920e3b08d2d8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
