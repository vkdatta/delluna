export const name="vertical_shades-fill";
export const id="dl_99adabcc5f7df60fdece";
export const url=new URL("../icons/smart-home/doors-windows-furniture/vertical_shades/vertical_shades-fill.svg?v=0bb9a57ed0753a7aa86a180340e16e4f71376c10977c3cf28f668330ea70ff27",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
