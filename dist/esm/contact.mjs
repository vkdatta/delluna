export const name="contact";
export const id="dl_cf20d49fffc44176a053";
export const url=new URL("../icons/communication/calls-contacts/contact/contact.svg?v=4b659734c70c87f5e047d4f393495365a5c89be647dadf8948e79e4e2b48d6cc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
