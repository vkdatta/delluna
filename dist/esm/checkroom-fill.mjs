export const name="checkroom-fill";
export const id="dl_a906c4867ef122034100";
export const url=new URL("../icons/smart-home/doors-windows-furniture/checkroom/checkroom-fill.svg?v=0b3dc4e2a9469631e76db045127d428380e6a023828cd2fbf4de407467ffa043",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
