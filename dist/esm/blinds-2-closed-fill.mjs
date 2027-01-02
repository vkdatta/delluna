export const name="blinds-2-closed-fill";
export const id="dl_dedf05e80c7c3e19ac72";
export const url=new URL("../icons/smart-home/doors-windows-furniture/blinds-2-closed/blinds-2-closed-fill.svg?v=81a3ebdcce2a05847f02e26a8dbe024d340ec45a009aa55f6ab35e8bf6ff67df",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
