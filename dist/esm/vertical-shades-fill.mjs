export const name="vertical-shades-fill";
export const id="dl_99adabcc5f7df60fdece";
export const url=new URL("../icons/smart-home/doors-windows-furniture/vertical-shades/vertical-shades-fill.svg?v=bcb5c8a66a60df6e7747d2d12602f3c854fbd4535f85229dfcb518444833abf4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
