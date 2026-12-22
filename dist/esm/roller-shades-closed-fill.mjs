export const name="roller-shades-closed-fill";
export const id="dl_73353b9962e27fb356e9";
export const url=new URL("../icons/smart-home/doors-windows-furniture/roller-shades-closed/roller-shades-closed-fill.svg?v=9bda168dafe90748e59ca7f1d1730370fd00314bcac5bc2b455f273379a762ac",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
