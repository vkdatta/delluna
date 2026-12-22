export const name="roller-shades-closed";
export const id="dl_2abc895f11879be8cf59";
export const url=new URL("../icons/smart-home/doors-windows-furniture/roller-shades-closed/roller-shades-closed.svg?v=560320e98aca89565a04efc521d262bd249f3d0b236c01d3c18c5b08b8e0d83f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
