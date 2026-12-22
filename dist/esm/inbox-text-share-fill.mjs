export const name="inbox-text-share-fill";
export const id="dl_8eea88dd24c35394c82c";
export const url=new URL("../icons/communication/email/inbox-text-share/inbox-text-share-fill.svg?v=5554cb0d4d88cf5e11ea669738cac3fbe78217a08bfa99adbb842aad59fde62a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
