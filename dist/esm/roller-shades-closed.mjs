export const name="roller-shades-closed";
export const id="dl_2abc895f11879be8cf59";
export const url=new URL("../icons/smart-home/doors-windows-furniture/roller-shades-closed/roller-shades-closed.svg?v=75d9c4cd69890377c8a48bad640a35e5591b1b841205b56f885bbdf469526ca9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
