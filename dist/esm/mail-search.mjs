export const name="mail-search";
export const id="dl_abcee0f47c4e4a0196b4";
export const url=new URL("../icons/communication/email/mail-search/mail-search.svg?v=2a765bcd8db297fe9e4897807dfcb012e29601c53ae8e5920c1f82f685c3d8eb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
