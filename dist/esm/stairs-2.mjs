export const name="stairs-2";
export const id="dl_eb4c0a92b9a23346bf52";
export const url=new URL("../icons/smart-home/doors-windows-furniture/stairs-2/stairs-2.svg?v=f5a2a87a2ebb6b57479c0f96728023c755bbbdf0034bc1d8144444684dde4ec9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
