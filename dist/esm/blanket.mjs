export const name="blanket";
export const id="dl_155696df43259f9d73a4";
export const url=new URL("../icons/smart-home/doors-windows-furniture/blanket/blanket.svg?v=69540f5c7d0e45db09a2bf496cdc04907e2f392aa0712eaaecad7ca513892c79",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
