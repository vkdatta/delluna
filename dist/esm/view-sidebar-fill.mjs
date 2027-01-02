export const name="view-sidebar-fill";
export const id="dl_ad2d14d0d01cf8c57ccf";
export const url=new URL("../icons/ui/layout-panels/view-sidebar/view-sidebar-fill.svg?v=cf854f7d6ff383f92e16b064755f58e3489ce4e33551ac2b97a47f8e88f58f34",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
