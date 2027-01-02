export const name="space-dashboard-2-fill";
export const id="dl_c16becd15a7ed48ab13c";
export const url=new URL("../icons/ui/layout-panels/space-dashboard-2/space-dashboard-2-fill.svg?v=3c6f7381534d73c80bf76c1d5b8561370ad3886032f1bf87787b0b5192e85a23",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
