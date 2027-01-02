export const name="unsubscribe";
export const id="dl_8fb97c1a361f41180d53";
export const url=new URL("../icons/communication/email/unsubscribe/unsubscribe.svg?v=717bc5f6fecbfc9426a64ee83ef9b3be431b2c97d53f51902bfc3b4b45283390",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
