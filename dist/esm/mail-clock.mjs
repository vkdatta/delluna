export const name="mail-clock";
export const id="dl_0df6af0f288a4c43b5c4";
export const url=new URL("../icons/communication/email/mail-clock/mail-clock.svg?v=327c4afc50297a5681f86456c8b4cb521e2cf52d0081070b8b92d8a8026e5342",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
