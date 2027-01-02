export const name="empty-dashboard-fill";
export const id="dl_74dd1187441c1fd3ea73";
export const url=new URL("../icons/ui/layout-panels/empty-dashboard/empty-dashboard-fill.svg?v=c38aaefbb321f5f79416be7e0a9ceac6c225809c6e81c188fabd0d85320d6b57",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
