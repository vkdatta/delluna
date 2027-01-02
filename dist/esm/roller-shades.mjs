export const name="roller-shades";
export const id="dl_9ef1c7b2db5ac5a03d5f";
export const url=new URL("../icons/smart-home/doors-windows-furniture/roller-shades/roller-shades.svg?v=4d9403d47ac716f0aa33a1a44d041ae877708defbe4497ed10cac41513142451",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
