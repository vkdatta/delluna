export const name="blinds-closed-fill";
export const id="dl_c7b3f2b6895b31fba65e";
export const url=new URL("../icons/smart-home/doors-windows-furniture/blinds-closed/blinds-closed-fill.svg?v=d99547e057c8cc0f8f3e74839d5231e1c1636a811c6a8b8f573ede1bd505e904",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
