export const name="tab-duplicate";
export const id="dl_73d28126928e6d3cd767";
export const url=new URL("../icons/ui/windows-tabs/tab-duplicate/tab-duplicate.svg?v=b6a03d668dc8dccb03e9939f0c47501e6c7cd30af7a306124a6d29c8be3d9d40",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
