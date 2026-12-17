export const name="contact_phone";
export const id="dl_1d1e989056d406d38f1e";
export const url=new URL("../icons/communication/calls-contacts/contact_phone/contact_phone.svg?v=fffa87cbdd6c1f04553eba8125763110d631d2eb0401600c494ce08b69335ace",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
