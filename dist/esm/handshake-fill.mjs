export const name="handshake-fill";
export const id="dl_515077f047c34058a159";
export const url=new URL("../icons/communication/calls-contacts/handshake/handshake-fill.svg?v=d9fc30d1f2431296e695a99dfac569aef54785fa32819ca23d960e4374b603b5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
