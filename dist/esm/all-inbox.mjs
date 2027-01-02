export const name="all-inbox";
export const id="dl_02354d01e232883eaaa7";
export const url=new URL("../icons/communication/email/all-inbox/all-inbox.svg?v=716c53aedbf8f1037fa5fe22d95bcb2367a08c3ad2732d05af297dbbb4e597d7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
