export const name="soundcloud-logo-light";
export const id="dl_0904d007441eb96faddc";
export const url=new URL("../icons/brands/logos/soundcloud-logo/soundcloud-logo-light.svg?v=ad04fa6d972a5e5627d6074bef32a799034fb21ef40c3ba41766a112666ac690",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
