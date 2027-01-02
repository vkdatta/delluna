export const name="roller-shades-fill";
export const id="dl_f0e5cf03750a64e7ed19";
export const url=new URL("../icons/smart-home/doors-windows-furniture/roller-shades/roller-shades-fill.svg?v=127715f0fc02dcb9c9389207410deef0443220c4e84981aa5d9293cf232b014d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
