export const name="dashboard";
export const id="dl_8a33e1efe412d9ba75e8";
export const url=new URL("../icons/ui/layout-panels/dashboard/dashboard.svg?v=d3d45b7866a0d559db56dc412e21ecbcac48d810f1f893097809d6b4109888e7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
