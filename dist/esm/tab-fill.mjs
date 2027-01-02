export const name="tab-fill";
export const id="dl_dc54b0515e4c4204c184";
export const url=new URL("../icons/ui/windows-tabs/tab/tab-fill.svg?v=bfe65f359a0e8ff6a6fcdfa84f8522b31f9d1b8aa263c20650dff1e7c28dea0d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
