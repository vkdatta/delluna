export const name="mail-badge";
export const id="dl_b2a8fff2a78f488ab733";
export const url=new URL("../icons/communication/email/mail-badge/mail-badge.svg?v=5bdbe4ac46aa4382b8ae17e6f8ee372ff61fc3c4b05cb431a2bd95fd3b1fce4e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
