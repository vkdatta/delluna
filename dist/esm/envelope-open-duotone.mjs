export const name="envelope-open-duotone";
export const id="dl_f3f4b932790d444e8363";
export const url=new URL("../icons/communication/email/envelope-open/envelope-open-duotone.svg?v=879c6c009609fa06505cd192f80f51a7e6bacffa7a6282e9bf4d412470f80f65",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
