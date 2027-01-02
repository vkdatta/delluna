export const name="shades-closed";
export const id="dl_1a1d9f9051005804cdb8";
export const url=new URL("../icons/smart-home/doors-windows-furniture/shades-closed/shades-closed.svg?v=b69c1217961a771a585c6c42fb3fad92c46f52df307748e12364d3a99767142a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
