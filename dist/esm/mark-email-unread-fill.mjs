export const name="mark-email-unread-fill";
export const id="dl_2a68cec12fb21037414b";
export const url=new URL("../icons/communication/email/mark-email-unread/mark-email-unread-fill.svg?v=4a4b996647c78d3ad1bcdf4f5bd2d40e3d01ed0150f22a8c4762dcd7d2592d9f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
