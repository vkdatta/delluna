export const name="space-dashboard-fill";
export const id="dl_73d7cb24425a9b4e3f81";
export const url=new URL("../icons/ui/layout-panels/space-dashboard/space-dashboard-fill.svg?v=bebcd4001f8ed502fb38d4b56d5361ebc4bfe77fa89446735c39f8733d2a8298",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
