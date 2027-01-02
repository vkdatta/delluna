export const name="moving-beds";
export const id="dl_603a117d57614f7e116b";
export const url=new URL("../icons/smart-home/doors-windows-furniture/moving-beds/moving-beds.svg?v=22ca6211ce821f8512fce9d4033e27d616cc81a47aed1557d42df5851c8a28df",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
