export const name="curtains";
export const id="dl_e22f1d3da4d7710b060d";
export const url=new URL("../icons/smart-home/doors-windows-furniture/curtains/curtains.svg?v=38e4555dfa5fc7599fe56090d78eb1e3c06ed0d5627e45b3c5da3e19dc726a8c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
