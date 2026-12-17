export const name="envelope-simple-open-thin";
export const id="dl_0b4b317db7e74240a85f";
export const url=new URL("../icons/communication/email/envelope-simple-open/envelope-simple-open-thin.svg?v=1611b8f24b25e32a2a2653b8fabde7dcf54528f1556b5924581eda00f8445307",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
