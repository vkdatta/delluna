export const name="roller-shades-fill";
export const id="dl_f0e5cf03750a64e7ed19";
export const url=new URL("../icons/smart-home/doors-windows-furniture/roller-shades/roller-shades-fill.svg?v=c59a0db1aa1c26603de8cedf26c5197537e80b39ee66f8279426d049b02e64b6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
