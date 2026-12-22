export const name="inbox-text-asterisk";
export const id="dl_706aaeac1ff84d6378d1";
export const url=new URL("../icons/communication/email/inbox-text-asterisk/inbox-text-asterisk.svg?v=48b4eff9a0d0080e604e00b41433bb91fa293dbbc9038687c53f907ee4e82c92",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
