export const name="dashboard-2-gear-fill";
export const id="dl_57f518de9e75b742ba87";
export const url=new URL("../icons/ui/layout-panels/dashboard-2-gear/dashboard-2-gear-fill.svg?v=04695ddb172679927881c95b60ee60d2f510052cf26280fa2067093d647b5a26",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
