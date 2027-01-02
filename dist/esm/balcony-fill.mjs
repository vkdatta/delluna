export const name="balcony-fill";
export const id="dl_24eee97ccce037961b12";
export const url=new URL("../icons/smart-home/doors-windows-furniture/balcony/balcony-fill.svg?v=0e050d937fd0837dde9b1744c8a8361e5788b7f67d8f730067742adaa57c079d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
