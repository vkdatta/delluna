export const name="mail-plus";
export const id="dl_6b926f6822a04a1ca4d5";
export const url=new URL("../icons/communication/email/mail-plus/mail-plus.svg?v=6bccd0e46bb37f96f0a7e303560159dbf06e424c41d14bb99c4a4a7ade2598f3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
