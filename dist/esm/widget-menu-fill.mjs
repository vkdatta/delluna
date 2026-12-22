export const name="widget-menu-fill";
export const id="dl_3c60e4aaed7aa6d1e50b";
export const url=new URL("../icons/mobile/apps/widget-menu/widget-menu-fill.svg?v=ec4421b8fc11eea02bc6b0f5a9dcaea2aba9b30d611e09f8d42c6078055c53e3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
