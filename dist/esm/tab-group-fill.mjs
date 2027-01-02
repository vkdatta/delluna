export const name="tab-group-fill";
export const id="dl_3e5e9fa75f3484570d41";
export const url=new URL("../icons/ui/windows-tabs/tab-group/tab-group-fill.svg?v=425aa1464c809a3b84cf540aef43d5beec42140032f18a4a1483c1d2b8a9f7fa",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
