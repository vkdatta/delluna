export const name="phone-incoming-bold";
export const id="dl_d99c9d8cbc80494fb300";
export const url=new URL("../icons/communication/calls-contacts/phone-incoming/phone-incoming-bold.svg?v=8b616cf29de89529c3a7fbac19ed8f6ee1a78d8bf986958f6a80f75aca421af5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
