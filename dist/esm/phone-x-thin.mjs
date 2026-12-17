export const name="phone-x-thin";
export const id="dl_45e6a3e033ad4c14b3a2";
export const url=new URL("../icons/communication/calls-contacts/phone-x/phone-x-thin.svg?v=faf912ef9751f801279a35108ff72be80246b5338946dc25b5d31251e4c33986",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
