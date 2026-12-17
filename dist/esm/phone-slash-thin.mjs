export const name="phone-slash-thin";
export const id="dl_5f6108ff66d74477a2cc";
export const url=new URL("../icons/communication/calls-contacts/phone-slash/phone-slash-thin.svg?v=bf6d80de902d250b9f00b81580df27f57cc4073fde48821e08914b5d71e1916c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
