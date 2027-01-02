export const name="table-bar";
export const id="dl_2f743696c5326c5c23a0";
export const url=new URL("../icons/smart-home/doors-windows-furniture/table-bar/table-bar.svg?v=ecfb3b646fcb7a5384fac99f1a942954b6ab95aa18355ce559cba51a28d06d01",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
