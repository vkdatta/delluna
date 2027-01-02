export const name="curtains-fill";
export const id="dl_0c4e1c96ba3ae0029198";
export const url=new URL("../icons/smart-home/doors-windows-furniture/curtains/curtains-fill.svg?v=8816f368b6b12bfbe8fcd93340c726c02e9616f0380448c58d96e953d39773e3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
