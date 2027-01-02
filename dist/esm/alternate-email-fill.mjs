export const name="alternate-email-fill";
export const id="dl_82eeafe19c4d2aa796d4";
export const url=new URL("../icons/communication/email/alternate-email/alternate-email-fill.svg?v=c66f8cf50ba2854e26718619458a6ba46f04da1f8a6358e51d9eb9e156693f00",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
