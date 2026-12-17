export const name="manage_accounts-fill";
export const id="dl_25a74b6112b136e199bc";
export const url=new URL("../icons/ui/settings/manage_accounts/manage_accounts-fill.svg?v=bd127ad2edebbe5313790e9df3f6104f169fc6db2cfef40f0b159944464cff67",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
