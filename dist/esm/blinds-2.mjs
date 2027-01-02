export const name="blinds-2";
export const id="dl_b8b0d69874ffe5b370ee";
export const url=new URL("../icons/smart-home/doors-windows-furniture/blinds-2/blinds-2.svg?v=be503395d167c17bb2d961168505ed5a4a01851e68d0bed5ba5db43e96cdf34e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
