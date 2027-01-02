export const name="blanket";
export const id="dl_155696df43259f9d73a4";
export const url=new URL("../icons/smart-home/doors-windows-furniture/blanket/blanket.svg?v=0ec625905c75c88aac63cdd1589e77d888215c44ba80131ca1efa049046b1535",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
