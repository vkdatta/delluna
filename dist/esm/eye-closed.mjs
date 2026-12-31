export const name="eye-closed";
export const id="dl_0d7fd46ed8344c0a87cd";
export const url=new URL("../icons/ui/visibility/eye-closed/eye-closed.svg?v=cf75505ba7d880c04129683159c5e7385b950036fffff7ebd7dae78f065eaef4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
