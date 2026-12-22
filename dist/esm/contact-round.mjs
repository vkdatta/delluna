export const name="contact-round";
export const id="dl_21ab568ba1444c5b8e3d";
export const url=new URL("../icons/communication/calls-contacts/contact-round/contact-round.svg?v=140e155a77281215a7a90c0be322ec9bbfeb86801483c5e94b725a986e723fda",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
