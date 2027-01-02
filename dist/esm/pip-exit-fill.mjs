export const name="pip-exit-fill";
export const id="dl_f95793a7193b03620597";
export const url=new URL("../icons/ui/windows-tabs/pip-exit/pip-exit-fill.svg?v=15b26475687f91dd37b5970d33958b7c6f4fbcddda1aa06e8cd7b81686485fc5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
