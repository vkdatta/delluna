export const name="curtains-closed";
export const id="dl_42b388d3b5181a9b088a";
export const url=new URL("../icons/smart-home/doors-windows-furniture/curtains-closed/curtains-closed.svg?v=45001951142590f1b12dd496054fd44c82a9521cef4997491a4701700cf34b52",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
